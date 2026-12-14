import { sendMail } from "../src/lib/email";

async function main() {
  const to = process.env.LEAD_NOTIFY_TO || process.env.SMTP_USER;
  if (!to) throw new Error("Set LEAD_NOTIFY_TO or SMTP_USER");
  if (!process.env.SMTP_PASS) throw new Error("Set SMTP_PASS to the sale@ mailbox password");

  const result = await sendMail({
    to,
    subject: "RWT SMTP test",
    html: "<p>SMTP from the Rise With Tech app is working.</p>",
  });

  console.log(result);
  if (!result.ok) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
