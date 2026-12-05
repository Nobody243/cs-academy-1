"use client";

import { type MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const PHOTO = "/images/hero/classroom.jpg";
const DEPTH = "/images/hero/classroom-depth.png";
const ASPECT = 16 / 9;
/** Horizontal focal point of the photo, kept in frame when it is cropped. */
const FOCUS_X = 0.6;
/** The picture is drawn slightly enlarged so shifted edges never show. */
const OVERSCAN = 0.94;

const VERTEX = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

// Every pixel is pushed by how near it is to the camera: the screen on the
// far wall stays put while the students in front slide and scale the most.
const FRAGMENT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uImage;
uniform sampler2D uDepth;
uniform vec2 uCover;
uniform float uOffsetX;
uniform vec2 uPointer;
uniform float uDolly;
uniform float uLift;

const float FOCUS = 0.16;

vec2 shift(vec2 uv, float depth) {
  float near = depth - FOCUS;
  return uPointer * near - (uv - vec2(0.56, 0.45)) * uDolly * near + vec2(0.0, uLift * near);
}

void main() {
  vec2 uv = (vUv - 0.5) * uCover * ${OVERSCAN.toFixed(2)} + 0.5;
  uv.x += uOffsetX;
  // March from the nearest layer back and keep the first surface that is
  // really there, so people in front always cover what is behind them.
  float depth = 0.0;
  float before = 1.0;
  for (int i = 0; i < 48; i++) {
    float layer = 1.0 - float(i) / 47.0;
    float found = texture2D(uDepth, uv + shift(uv, layer)).r;
    if (found >= layer) {
      // Close in on the exact surface between this layer and the one before.
      float low = layer;
      float high = before;
      for (int j = 0; j < 5; j++) {
        float mid = (low + high) * 0.5;
        if (texture2D(uDepth, uv + shift(uv, mid)).r >= mid) low = mid; else high = mid;
      }
      depth = low;
      break;
    }
    before = layer;
  }
  vec2 source = clamp(uv + shift(uv, depth), 0.001, 0.999);
  gl_FragColor = texture2D(uImage, source);
}`;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

function createTexture(gl: WebGLRenderingContext, unit: number, image: HTMLImageElement) {
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return texture;
}

/**
 * A photograph of a lesson with real depth. A depth map of the same picture
 * drives a small shader, so moving the pointer or scrolling shifts near things
 * (the students) more than far things (the teacher and the screen).
 * Without WebGL, or with reduced motion, the plain photograph is shown.
 */
export function DepthScene({
  pointerX,
  pointerY,
  progress,
  still,
  className,
}: {
  /** -0.5 to 0.5 across the hero. */
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  /** 0 at the top of the hero, 1 once it has scrolled through. */
  progress: MotionValue<number>;
  still: boolean;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (still || !canvas) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const program = createProgram(gl);
    if (!program) return;

    let frame = 0;
    let disposed = false;
    let visible = true;
    let width = 0;
    let height = 0;
    const started = performance.now();
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uCover = uniform("uCover");
    const uOffsetX = uniform("uOffsetX");
    const uPointer = uniform("uPointer");
    const uDolly = uniform("uDolly");
    const uLift = uniform("uLift");

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
      // The hero scales this element down with a transform; size from layout instead.
      width = Math.max(1, Math.round(canvas.offsetWidth * ratio));
      height = Math.max(1, Math.round(canvas.offsetHeight * ratio));
      if (box.width === 0) return;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      const aspect = width / height;
      const coverX = aspect > ASPECT ? 1 : aspect / ASPECT;
      const coverY = aspect > ASPECT ? ASPECT / aspect : 1;
      gl.uniform2f(uCover, coverX, coverY);
      gl.uniform1f(uOffsetX, (FOCUS_X - 0.5) * (1 - coverX * OVERSCAN) * (coverX < 1 ? 1 : 0));
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || !visible) return;
      const seconds = (now - started) / 1000;
      const scrolled = progress.get();
      // Opening move: the camera eases forward into the room.
      const intro = 1 - Math.min(1, seconds / 2.2);
      const pushIn = intro * intro * intro * 0.32;
      // Without a mouse the camera drifts gently so the depth still reads.
      const swayX = hover ? pointerX.get() : Math.sin(seconds * 0.55) * 0.34;
      const swayY = hover ? pointerY.get() : Math.cos(seconds * 0.4) * 0.16;
      gl.uniform2f(uPointer, swayX * 0.07, -swayY * 0.04);
      gl.uniform1f(uDolly, pushIn - scrolled * 0.13);
      gl.uniform1f(uLift, scrolled * 0.028);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      frame = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!frame && !disposed && visible) frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    const resizer = new ResizeObserver(resize);

    Promise.all([loadImage(PHOTO), loadImage(DEPTH)])
      .then(([photo, depth]) => {
        if (disposed) return;
        createTexture(gl, 0, photo);
        createTexture(gl, 1, depth);
        gl.uniform1i(uniform("uImage"), 0);
        gl.uniform1i(uniform("uDepth"), 1);
        resize();
        resizer.observe(canvas);
        observer.observe(canvas);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        setLive(true);
        wake();
      })
      .catch(() => undefined);

    const lost = (event: Event) => {
      event.preventDefault();
      disposed = true;
      setLive(false);
    };
    canvas.addEventListener("webglcontextlost", lost);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, [pointerX, pointerY, progress, still]);

  return (
    <div aria-hidden className={cn("absolute inset-0 overflow-hidden bg-[#dfe7e6]", className)}>
      <Image
        src={PHOTO}
        alt=""
        fill
        priority
        sizes="100vw"
        className="scale-[1.064] object-cover object-[60%_50%]"
      />
      <canvas
        ref={canvasRef}
        className={cn(
          "absolute inset-0 size-full transition-opacity duration-700",
          live ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}
