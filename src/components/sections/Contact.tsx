// "use client";

// import { useState } from "react";

// export default function Contact() {

//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);

//   async function handleSubmit(e: any) {
//     e.preventDefault();

//     setLoading(true);
//     setSuccess(false);

//     const formData = new FormData(e.target);

//     await fetch("/api/send-email", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         name: formData.get("name"),
//         email: formData.get("email"),
//         message: formData.get("message"),
//       }),
//     });

//     setLoading(false);
//     setSuccess(true);

//     e.target.reset();
//   }

//   return (
//     <section className="py-24 bg-cream">

//       <div className="max-w-3xl mx-auto px-4">

//         <h2 className="text-3xl font-bold text-center text-primary mb-10">
//           تواصل معنا
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-6">

//           <input
//             name="name"
//             placeholder="الاسم"
//             required
//             className="w-full p-3 rounded-lg border"
//           />

//           <input
//             name="email"
//             type="email"
//             placeholder="البريد الإلكتروني"
//             required
//             className="w-full p-3 rounded-lg border"
//           />

//           <textarea
//             name="message"
//             rows={5}
//             placeholder="اكتب رسالتك هنا..."
//             required
//             className="w-full p-3 rounded-lg border"
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className="
//               w-full
//               bg-primary
//               text-white
//               py-3
//               rounded-lg
//               hover:bg-accent
//               transition
//               disabled:opacity-50
//             "
//           >
//             {loading ? "جارى الإرسال..." : "إرسال الرسالة"}
//           </button>

//         </form>

//         {success && (
//           <p className="text-green-600 text-center mt-6 font-semibold">
//             ✅ تم إرسال الرسالة بنجاح
//           </p>
//         )}

//       </div>

//     </section>
//   );
// }
"use client";

import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

export default function Contact() {

  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [lastSent, setLastSent] = useState(0);

  const sendEmail = (e:any) => {
  e.preventDefault();
  const now = Date.now();

  // 🛡️ Rate Limit Protection
  if (now - lastSent < 30000) {
    alert("انتظر قليلاً قبل إرسال رسالة أخرى");
    return;
  }

  setLastSent(now);

  const formData = new FormData(form.current!);

  // 🚫 BOT detected
  if (formData.get("company")) {
    return;
  }
    setLoading(true);


  emailjs.sendForm(
    "service_rxgq6ak",
    "template_ubfblap",
    form.current!,
    "ROF6r1uEd2Yf3VE1C"
  )
  .then(() => {
      setSuccess(true);
      setLoading(false);
      form.current?.reset();
  });
  
};

  return (
    <section className="py-24 bg-cream">

      <div className="max-w-3xl mx-auto px-4">

        <h2 className="text-3xl font-bold text-center mb-10">
          تواصل معنا
        </h2>

        <form ref={form} onSubmit={sendEmail} className="space-y-6">

          <input name="name" placeholder="الاسم" required className="w-full p-3 border rounded"/>

          <input name="email" type="email" placeholder="البريد الإلكتروني" required className="w-full p-3 border rounded"/>

          <textarea name="message" rows={5} placeholder="اكتب رسالتك هنا..." required className="w-full p-3 border rounded"/>

          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white px-6 py-3 rounded w-full"
          >
            {loading ? "جارى الإرسال..." : "إرسال"}
          </button>

        </form>

        {success && (
          <p className="text-green-600 text-center mt-6">
            ✅ تم إرسال الرسالة بنجاح
          </p>
        )}

      </div>

    </section>
  );
}