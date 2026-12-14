import nodemailer from "nodemailer";

const attempts = [
  { host: "smtpout.secureserver.net", port: 465, secure: true },
  { host: "smtpout.secureserver.net", port: 587, secure: false },
  { host: "smtp.office365.com", port: 587, secure: false },
];

async function main() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) throw new Error("SMTP_USER and SMTP_PASS required");

  for (const attempt of attempts) {
    const transporter = nodemailer.createTransport({
      ...attempt,
      auth: { user, pass },
      connectionTimeout: 12000,
      greetingTimeout: 12000,
      socketTimeout: 12000,
    });
    try {
      await transporter.verify();
      console.log(`OK ${attempt.host}:${attempt.port} secure=${attempt.secure}`);
      const info = await transporter.sendMail({
        from: { name: "Rise With Tech", address: process.env.EMAIL_FROM || user },
        to: process.env.LEAD_NOTIFY_TO || user,
        subject: "RWT SMTP test",
        text: "SMTP from the Rise With Tech app is working.",
        html: "<p>SMTP from the Rise With Tech app is working.</p>",
      });
      console.log("sent", info.messageId, info.response);
      return;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.log(`FAIL ${attempt.host}:${attempt.port} ${message}`);
    }
  }
  process.exit(1);
}

main();
