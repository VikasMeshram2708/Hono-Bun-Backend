import { transporter } from "./mailer";

type EmailParams = {
  to: string;
  subject: string;
  text: string;
};

export async function customSendMail({ subject, text, to }: EmailParams) {
  if (!to || !subject || !text) {
    throw new Error("Missing required email parameters");
  }

  try {
    transporter.sendMail({
      from: "host@localhost",
      to: to,
      subject: subject,
      text: text,
    });
  } catch (error) {
    throw new Error("Something went wrong while sending email");
  }
}
