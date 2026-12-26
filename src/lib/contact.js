/**
 * Sends a contact-form message by email via Web3Forms (https://web3forms.com).
 * To switch provider (Formspree, EmailJS…), only this file needs to change.
 */
const ENDPOINT = 'https://api.web3forms.com/submit';

export async function sendMessage({ name, email, subject, message }) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!accessKey) {
    if (import.meta.env.DEV) {
      console.warn(
        '[contact] VITE_WEB3FORMS_KEY is not set. Copy .env.example to .env and add your key.',
      );
    }
    throw new Error("The contact form isn't configured yet.");
  }

  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: 'Portfolio contact form',
        subject: `New message: ${subject}`,
        name,
        email,
        message,
      }),
    });
  } catch {
    throw new Error('Network error — please check your connection and try again.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Something went wrong while sending your message.');
  }
  return data;
}
