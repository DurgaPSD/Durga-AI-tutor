import { AuthForm } from "@/components/auth/auth-form";
import { Header } from "@/components/header";

export default function SignUpPage() {
  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center p-6">
        <AuthForm mode="signup" />
      </main>
    </>
  );
}
