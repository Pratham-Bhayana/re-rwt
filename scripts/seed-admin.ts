import bcrypt from "bcryptjs";
import { connectDb } from "../src/lib/db";
import { DEFAULT_PACKAGES } from "../src/lib/constants";
import { EmailSequence } from "../src/models/EmailSequence";
import { EmailTemplate } from "../src/models/EmailTemplate";
import { ProductPackage } from "../src/models/ProductPackage";
import { User } from "../src/models/User";
import { DEFAULT_TEMPLATES } from "../src/lib/email-templates";

const TEMPLATES = DEFAULT_TEMPLATES;

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD");
  }
  if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI");

  await connectDb();
  const passwordHash = await bcrypt.hash(password, 12);
  await User.findOneAndUpdate(
    { email: email.toLowerCase() },
    { name: "RWT Admin", email: email.toLowerCase(), passwordHash, role: "admin", active: true },
    { upsert: true, new: true },
  );

  for (const template of TEMPLATES) {
    await EmailTemplate.findOneAndUpdate({ slug: template.slug }, { $setOnInsert: { ...template, active: true } }, { upsert: true });
  }

  const auto = await EmailTemplate.findOne({ slug: "lead-auto-reply" });
  const f1 = await EmailTemplate.findOne({ slug: "follow-up-1" });
  const f2 = await EmailTemplate.findOne({ slug: "follow-up-2" });
  const f3 = await EmailTemplate.findOne({ slug: "follow-up-3" });
  if (auto && f1 && f2 && f3) {
    await EmailSequence.findOneAndUpdate(
      { slug: "new-lead-follow-up" },
      {
        name: "New lead follow-up",
        slug: "new-lead-follow-up",
        trigger: "lead_created",
        stopOnReply: true,
        stopOnStageChange: true,
        active: true,
        steps: [
          { delayDays: 0, templateId: auto._id },
          { delayDays: 2, templateId: f1._id },
          { delayDays: 5, templateId: f2._id },
          { delayDays: 10, templateId: f3._id },
        ],
      },
      { upsert: true },
    );
  }

  for (const pack of DEFAULT_PACKAGES) {
    await ProductPackage.findOneAndUpdate({ name: pack.name }, pack, { upsert: true });
  }

  console.log(`Seeded admin ${email.toLowerCase()} and default templates/sequence/packages.`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
