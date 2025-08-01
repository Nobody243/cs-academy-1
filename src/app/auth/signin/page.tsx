import SignInForm from "@/components/forms/SignInForm";
import AuthLayout from "@/components/sections/auth/AuthLayout";

export default function SignIn() {
  return (
    <AuthLayout title="Welcome Back" description="Sign in to your CS Academy account">
      <SignInForm />
    </AuthLayout>
  );
}
