// "use server";
// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);

// export async function sendEmail(
//   prevState: any,
//   formData: FormData
// ) {
//   try {

//     console.log("SERVER ACTION WORKED");

//     const name = formData.get("name") as string;
//     const email = formData.get("email") as string;
//     const message = formData.get("message") as string;

//     // ✅ احفظ الرد في متغير
//     const response = await resend.emails.send({
//       from: "onboarding@resend.dev",
//       to: "stantonydeacons@gmail.com",
//       subject: "TEST MESSAGE",
//       html: `<h1>${name}</h1><p>${message}</p>`,
//     });

//     // ✅ استخدمه فعليًا
//     console.log("RESEND RESPONSE:", response);

//     return { success: true };

//   } catch (error) {
//     console.error("RESEND ERROR:", error);
//     return { success: false };
//   }
// }