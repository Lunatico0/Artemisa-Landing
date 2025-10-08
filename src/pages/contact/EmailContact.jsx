import React, { useRef, useState } from 'react';
import CTAButton from '@ui/CTAButton'
// import emailjs from '@emailjs/browser';
// import Toast from '@/components/ui/Toast.jsx';

const EmailContact = () => {
  const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const form = useRef();
  const [toast, setToast] = useState(null);

  // const sendEmail = (e) => {
  //   e.preventDefault();

  //   if (!form.current) {
  //     console.error("El form todavía no está montado");
  //     return;
  //   }

  //   const now = new Date().toLocaleString("es-AR", {
  //     dateStyle: "full",
  //     timeStyle: "short"
  //   });

  //   const timeInput = form.current.querySelector("input[name='time']");
  //   if (timeInput) timeInput.value = now;

  //   emailjs
  //     .sendForm(serviceID, templateID, form.current, {
  //       publicKey,
  //     })
  //     .then(
  //       () => {
  //         setToast({
  //           type: "success",
  //           message: "¡Correo enviado con éxito!",
  //         });
  //         e.target.reset();
  //       },
  //       (error) => {
  //         setToast({
  //           type: "error",
  //           message: `Ocurrió un error: ${error.text}`,
  //         });
  //       }
  //     );
  // };

  return (
    <>
      <form
        ref={form}
        // onSubmit={sendEmail}
        className="flex flex-col w-full space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          aria-label='Nombre completo. Opcional.'
          className="w-full p-3 rounded-lg text-textDark border border-primary/40 bg-bgLight/90 focus:outline-none focus:ring-2 focus:ring-accent"
        />

        <input
          type="email"
          name="email"
          placeholder="Email *"
          required
          aria-label='Email obligatorio.'
          className="w-full p-3 rounded-lg text-textDark border border-primary/40 bg-bgLight/90 focus:outline-none focus:ring-2 focus:ring-accent"
        />

        <textarea
          name="message"
          placeholder="Mensaje *"
          rows="3"
          required
          aria-label='Mensaje.'
          className="w-full p-3 rounded-lg text-textDark border border-primary/40 bg-bgLight/90 focus:outline-none focus:ring-2 focus:ring-accent"
        />

        <input type="hidden" name="time" />

        <CTAButton
          content='Solicitar Cotización Ahora'
          background='bg-primary'
          as="submit"
          hover="hover:bg-textAccent"
          padding="px-6 py-3"
          text="text-textLight"
          className='w-full'
        />
      </form>

      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </>
  )
}

export default EmailContact
