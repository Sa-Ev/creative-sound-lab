import axios from "axios";

export type ContactFormPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
  recaptchaToken: string;
};

export const sendContactForm = async (data: ContactFormPayload) => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/email`,
      data,
      {headers: {"Content-Type": "application/json"}},
    );

    return response.data;
  } catch (err: unknown) {
    let message = "Unbekannter Fehler beim Senden.";
    if (axios.isAxiosError(err)) {
      message = err.response?.data?.error || err.message || message;
    } else if (err instanceof Error) {
      message = err.message;
    }
    throw new Error(message);
  }
};
