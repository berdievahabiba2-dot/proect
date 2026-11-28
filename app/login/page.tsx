import LoginHero from "@/components/auth/LoginHero";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-wrap bg-white">
      <LoginHero />
      <LoginForm />
    </div>
  );
}