// Never put anything the visitor typed in this email. Anyone can enter someone
// else's address, so the form must not be able to send them custom text.
//
// This reads like a personal note on purpose. Gmail filed a version with a
// large banner, cards and a button under Promotions.

const SITE = "https://savingsooner.org";
const CURRICULUM_URL = `${SITE}/#curriculum`;

const paragraph =
  "margin:0 0 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#222233;";

const beforeLink = [
  "Hi,",
  "Thanks for signing up for the SavingSooner summer bootcamp! We got your sign-up, and we're really glad you're interested.",
  "You'll learn how markets actually work, then use that to build your own business idea and pitch it. More than 200 students from 25 states have taken part so far.",
  "Here's something to think about in the meantime: what's the last thing you bought, and would you still have bought it if it cost $5 more? That's called price elasticity, and it's one of the ideas you'll learn to use.",
];

const linkIntro = "If you're curious, you can";
const linkText = "see everything we cover";

const afterLink = [
  "We'll email you dates and details once they're ready, so there's nothing you need to do right now. If you have a question, just reply to this email.",
];

const footer =
  "You got this because someone signed up with this address at savingsooner.org. If that wasn't you, or you don't want these emails, reply and we'll take you off the list.";

export const subject = "Thanks for signing up for SavingSooner!";

export const text = [
  ...beforeLink,
  `${linkIntro} ${linkText}: ${CURRICULUM_URL}`,
  ...afterLink,
  "Talk soon,\nThe SavingSooner team",
  footer,
].join("\n\n");

const toHtml = (content: string) => `<p style="${paragraph}">${content}</p>`;

// Email apps need simple tags and inline styles. Many ignore modern CSS.
export const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${subject}</title>
</head>
<body style="margin:0;padding:16px;">
<div style="max-width:560px;">
<img src="${SITE}/email/thank-you.png" width="560" alt="SavingSooner" style="display:block;width:100%;max-width:560px;height:auto;margin:0 0 24px;border:0;border-radius:12px;">
${beforeLink.map(toHtml).join("\n")}
${toHtml(`${linkIntro} <a href="${CURRICULUM_URL}" style="color:#403cd5;">${linkText}</a>.`)}
${afterLink.map(toHtml).join("\n")}
${toHtml("Talk soon,<br>The SavingSooner team")}
<p style="${paragraph}font-size:13px;line-height:1.5;color:#6b6b80;">${footer}</p>
</div>
</body>
</html>`;
