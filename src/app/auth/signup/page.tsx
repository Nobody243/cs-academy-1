import SignUpForm from "@/components/forms/SignUpForm";
import AuthLayout from "@/components/sections/auth/AuthLayout";

export default function SignUp() {
  return (
    <AuthLayout title="Join CS Academy" description="Create your account to start learning">
      <SignUpForm />
    </AuthLayout>
  );
}
