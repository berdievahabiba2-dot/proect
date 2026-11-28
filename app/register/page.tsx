
import LoginHero from "@/components/auth/LoginHero";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-wrap bg-white">
      <LoginHero />
      <RegisterForm />
    </div>
  );
}
