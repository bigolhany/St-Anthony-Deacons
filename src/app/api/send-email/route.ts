import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    message: "API is working",
  });
}



// import { Resend } from "resend";

// // ✅ إنشاء instance خارج الـ function
// const resend = new Resend(process.env.RESEND_API_KEY);

// // ✅ إجبار Next.js يستخدم Node runtime
// export const runtime = "nodejs";

// export async function POST(req: Request) {
//   try {

//     const { name, email, message } = await req.json();

//    const response = await resend.emails.send({
//   from: "St Anthony Website <onboarding@resend.dev>",
//   to: ["stantonydeacons@gmail.com"],
//   subject: "📩 رسالة جديدة من الموقع",
//   html: `
//     <h2>رسالة جديدة</h2>
//     <p><b>الاسم:</b> ${name}</p>
//     <p><b>الإيميل:</b> ${email}</p>
//     <p>${message}</p>
//   `,
// });

// console.log("RESEND RESPONSE:", response);

//     return Response.json({ success: true });

//   } catch (error) {

//     console.error("EMAIL ERROR:", error);

//     return Response.json({ success: false });
//   }
// }