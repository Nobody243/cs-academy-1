import React from 'react';
import Underline from '@/components/ui/underline';

// Example usage of the Underline component
export default function UnderlineExamples() {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <h1 className="text-3xl font-bold text-center mb-8">Underline Component Examples</h1>
      
      {/* Basic Usage */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Basic Gradient Underline</h2>
        <p className="text-gray-600">A full-width teal gradient underline</p>
        <Underline />
      </div>

      {/* Different Variants */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Different Variants</h2>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Gradient (default)</p>
          <Underline variant="gradient" color="teal" />
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Solid</p>
          <Underline variant="solid" color="cyan" />
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Dashed</p>
          <Underline variant="dashed" color="blue" />
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Dotted</p>
          <Underline variant="dotted" color="purple" />
        </div>
      </div>

      {/* Different Colors */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Different Colors</h2>
        
        {(['teal', 'cyan', 'blue', 'purple', 'green', 'red', 'gray'] as const).map((color) => (
          <div key={color} className="space-y-2">
            <p className="text-sm text-gray-600 capitalize">{color}</p>
            <Underline color={color} />
          </div>
        ))}
      </div>

      {/* Different Thickness */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Different Thickness</h2>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Thin</p>
          <Underline thickness="thin" />
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Medium (default)</p>
          <Underline thickness="medium" />
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Thick</p>
          <Underline thickness="thick" />
        </div>
      </div>

      {/* Different Widths */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Different Widths</h2>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Full width (default)</p>
          <Underline width="full" />
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Half width</p>
          <Underline width="half" />
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Quarter width</p>
          <Underline width="quarter" />
        </div>
      </div>

      {/* Animated */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Animated Underline</h2>
        <p className="text-gray-600">Refresh the page to see the animation</p>
        <Underline animated />
      </div>

      {/* Usage in Headers */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage in Headers</h2>
        
        <div className="text-center">
          <h3 className="text-xl font-bold mb-2">Centered Header</h3>
          <div className="flex justify-center">
            <Underline width="quarter" animated />
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-bold mb-2">Left Aligned Header</h3>
          <Underline width="half" color="cyan" />
        </div>
      </div>

      {/* Custom Styling */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Custom Styling</h2>
        <p className="text-gray-600">Using custom className</p>
        <Underline 
          className="mx-auto rounded-full shadow-lg" 
          width="half" 
          thickness="thick"
          color="purple"
        />
      </div>
    </div>
  );
}
