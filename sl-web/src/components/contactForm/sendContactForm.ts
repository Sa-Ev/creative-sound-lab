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

    if (response.data?.success === false) {
      return {
        success: false,
        errorCode: response.data.errorCode || "SERVER_ERROR",
      };
    }

    return {success: true, data: response.data};
  } catch (err: unknown) {
    let errorCode = "UNKNOWN_ERROR";

    if (axios.isAxiosError(err)) {
      errorCode = err.response?.data?.errorCode || "NETWORK_ERROR";
    }

    return {success: false, errorCode};
  }
};
