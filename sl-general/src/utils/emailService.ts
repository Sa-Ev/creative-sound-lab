import {env} from 'src/config/env';
import nodemailer from 'nodemailer';

const SMTP_SSL_PORT = 465;

const createTransport = () => {
// eslint-disable-next-line no-console
  console.log('Creating email transport with settings:', {
    host: env.EMAIL_HOST,
    port: env.EMAIL_PORT,
    secure: env.EMAIL_PORT === SMTP_SSL_PORT,
  });

  return nodemailer.createTransport({
    host: env.EMAIL_HOST,
    port: env.EMAIL_PORT,
    secure: env.EMAIL_PORT === SMTP_SSL_PORT,
    auth: {
      user: env.EMAIL_ADMIN,
      pass: env.EMAIL_ADMIN_PASS,
    },
    tls: {rejectUnauthorized: false},
    debug: true,
  });
};

export const sendPasswordResetEmail = async (
  email: string,
  tempPassword: string,
): Promise<boolean> => {
  try {
    // eslint-disable-next-line no-console
    console.log('Sending email to:', email);
    const transporter = createTransport();

    try {
      const verify = await transporter.verify();
      // eslint-disable-next-line no-console
      console.log('SMTP connection verified:', verify);
    } catch (verifyError) {
    // eslint-disable-next-line no-console
      console.error('SMTP connection error:', verifyError);
    }

    const info = await transporter.sendMail({
      from: `"Creative Sound Lab Admin" <${process.env.EMAIL_ADMIN}>`,
      to: email,
      subject: 'Password Reset for Admin Panel',
      // eslint-disable-next-line max-len
      text: `Your new temporary password: ${tempPassword}\n\nWe recommend changing your password to a more secure one after logging in.`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
          <h2>Admin Panel Password Reset</h2>
          <p>You requested a password reset for the Creative Sound Lab admin panel.</p>
          <p>Your new temporary password: <strong>${tempPassword}</strong></p>
          <p>We recommend changing your password to a more secure one after logging in.</p>
          <p>Best regards,<br>Creative Sound Lab Team</p>
        </div>
      `,
    });

    // eslint-disable-next-line no-console
    console.log('Email sent successfully:', info.messageId);

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error sending email:', error);

    return false;
  }
};
