import emailjs from '@emailjs/browser';

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/**
 * Send a contact form message via EmailJS.
 * @param {{ name: string, email: string, message: string }} formData
 * @returns {Promise<void>}
 */
export const sendEmail = async ({ name, email, message }) => {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.warn(
      '[EmailJS] Missing env vars. Copy .env.example → .env and fill in your credentials.'
    );
    // In dev, simulate a successful send so UI can be tested
    await new Promise((res) => setTimeout(res, 1200));
    return;
  }

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: name,
      from_email: email,
      message,
      to_name: 'Saksham',
    },
    { publicKey: PUBLIC_KEY }
  );
};
