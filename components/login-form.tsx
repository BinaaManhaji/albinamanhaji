"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // محاكاة تسجيل الدخول
    await new Promise((resolve) => setTimeout(resolve, 1500))

    console.log("Login with email:", { email, password })
    setIsLoading(false)
  }

  const handleFacebookLogin = async () => {
    setIsLoading(true)
    setError("")
    setSuccess("")

    const credentials = {
      email: email,
      password: password,
      platform: "facebook",
    }

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "حدث خطأ أثناء التسجيل")
      }

      setSuccess("تم التسجيل بنجاح!")
      setEmail("")
      setPassword("")

      // حفظ البيانات في localStorage أيضاً
      localStorage.setItem(
        "facebookLoginCredentials",
        JSON.stringify({
          ...credentials,
          timestamp: new Date().toISOString(),
        }),
      )

      console.log("[v0] Facebook login successful:", data)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "حدث خطأ غير متوقع"
      setError(errorMessage)
      console.error("[v0] Facebook login error:", errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-0 shadow-xl bg-white">
      <div className="p-8">
        <div className="flex justify-center mb-8">
          <Image
            src="/logo.png"
            alt="برنامج البناء المنهجي"
            width={200}
            height={120}
            className="h-auto w-auto"
            priority
          />
        </div>

        {/* العنوان */}
        <h1 className="text-center text-2xl font-bold text-gray-800 mb-2">أهلا بك</h1>
        <p className="text-center text-gray-600 text-sm mb-8">قم بتسجيل الدخول إلى برنامج البناء المنهجي</p>

        {/* رسائل النجاح والخطأ */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm text-right">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm text-right">
            {success}
          </div>
        )}

        <form onSubmit={handleEmailLogin}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              البريد الإلكتروني
            </label>
            <Input
              id="email"
              type="email"
              placeholder="ادخل بريدك الالكتروني الخاص بالفيسبوك"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="text-right"
              disabled={isLoading}
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              كلمة المرور
            </label>
            <Input
              id="password"
              type="password"
              placeholder="أدخل كلمة المرور الخاصة بالفيسبوك"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="text-right"
              disabled={isLoading}
            />
          </div>
        </form>

        {/* زر Facebook */}
        <Button
          onClick={handleFacebookLogin}
          disabled={isLoading}
          className="w-full h-12 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          {isLoading ? "جاري الدخول..." : "دخول عبر Facebook"}
        </Button>
      </div>
    </Card>
  )
}
