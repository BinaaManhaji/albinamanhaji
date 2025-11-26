import { LoginForm } from "@/components/login-form"

export const metadata = {
  title: "البناء المنهجي - تسجيل الدخول",
  description: "صفحة تسجيل الدخول إلى برنامج البناء المنهجي",
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </main>
  )
}
