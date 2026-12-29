// Never put anything the visitor typed in this email. Anyone can enter someone
// else's address, so the form must not be able to send them custom text.

const SITE = "https://savingsooner.org";

const font =
  "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
const body = `${font}font-size:16px;line-height:1.6;color:#3a3a55;`;

const intro =
  "We got your sign-up for the SavingSooner summer bootcamp, and we're really glad you're interested. Here's a taste of what you'll learn:";

const topics = [
  {
    title: "How markets really work",
    text: "Why prices move, how people decide what to buy, and what a business should actually charge.",
  },
  {
    title: "Building your own business idea",
    text: "Find a real problem, figure out who would pay to fix it, and check that the numbers work.",
  },
  {
    title: "Pitching it",
    text: "Present your idea the way founders pitch to investors.",
  },
];

const question =
  "Think of the last thing you bought. Why did it cost that much, and would you still have bought it for $5 more?";
const questionNote =
  "That's price elasticity, and it's one of the ideas you'll learn to use.";

const next =
  "We'll email you dates and details as soon as they're ready. You don't need to do anything until then. Got a question? Just reply to this email.";

const stat = "120+ students from 17 states have taken part so far.";

const footer =
  "You got this because someone signed up with this address at savingsooner.org. If that wasn't you, or you don't want these emails, reply and we'll take you off the list.";

export const subject = "You're on the list for SavingSooner";

export const text = [
  "Thanks for signing up!",
  intro,
  ...topics.map((topic, index) => `${index + 1}. ${topic.title}\n${topic.text}`),
  `Something to think about:\n${question}\n${questionNote}`,
  `What happens next:\n${next}`,
  stat,
  `See the full curriculum: ${SITE}/#curriculum`,
  "Talk soon,\nThe SavingSooner team",
  footer,
].join("\n\n");

const topicRows = topics
  .map(
    (topic, index) => `
<tr>
<td width="36" valign="top" style="padding:0 16px 20px 0;">
<div style="${font}width:36px;height:36px;border-radius:10px;background-color:#ecebff;color:#403cd5;font-size:16px;font-weight:700;line-height:36px;text-align:center;">${index + 1}</div>
</td>
<td valign="top" style="${body}padding:0 0 20px;">
<strong style="color:#16165c;">${topic.title}</strong><br>${topic.text}
</td>
</tr>`,
  )
  .join("");

// Email apps need tables and inline styles. Many ignore modern CSS.
export const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f6;">
<div style="display:none;max-height:0;overflow:hidden;">Here's what you'll learn, and what happens next.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f6;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;">
<tr><td style="background-color:#16165c;">
<a href="${SITE}"><img src="${SITE}/email/on-the-list.png" width="600" alt="SavingSooner: You're on the list." style="${font}display:block;width:100%;height:auto;border:0;color:#ffffff;font-size:24px;font-weight:700;"></a>
</td></tr>
<tr><td style="padding:32px 28px 8px;">
<h1 style="${font}margin:0 0 12px;font-size:28px;line-height:1.25;font-weight:700;color:#16165c;">Thanks for signing up!</h1>
<p style="${body}margin:0 0 24px;">${intro}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${topicRows}
</table>
</td></tr>
<tr><td style="padding:4px 28px 28px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#16165c;border-radius:12px;">
<tr><td style="padding:22px 24px;">
<p style="${font}margin:0 0 8px;font-size:14px;line-height:1.4;font-weight:700;color:#59b4ff;">Something to think about</p>
<p style="${font}margin:0 0 10px;font-size:18px;line-height:1.5;font-weight:600;color:#ffffff;">${question}</p>
<p style="${font}margin:0;font-size:15px;line-height:1.5;color:#d8d8e3;">${questionNote}</p>
</td></tr>
</table>
</td></tr>
<tr><td style="padding:0 28px 32px;">
<h2 style="${font}margin:0 0 8px;font-size:20px;line-height:1.3;font-weight:700;color:#16165c;">What happens next</h2>
<p style="${body}margin:0 0 12px;">${next}</p>
<p style="${body}margin:0 0 24px;">${stat}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr><td style="background-color:#403cd5;border-radius:10px;">
<a href="${SITE}/#curriculum" style="${font}display:inline-block;padding:14px 24px;font-size:16px;font-weight:600;color:#ffffff;text-decoration:none;">See what you'll learn</a>
</td></tr>
</table>
<p style="${body}margin:28px 0 0;">Talk soon,<br><strong style="color:#16165c;">The SavingSooner team</strong></p>
</td></tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
<tr><td style="${font}padding:20px 28px;font-size:13px;line-height:1.5;color:#6b6b80;text-align:center;">${footer}</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
