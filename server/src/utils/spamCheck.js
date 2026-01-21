const spamKeywords = [
  "seo",
  "backlinks",
  "crypto",
  "casino",
  "loan",
  "forex",
  "bitcoin",
  "marketing"
];

const tempEmailDomains = [
  "tempmail",
  "mailinator",
  "10minutemail",
  "guerrillamail"
];

module.exports = function spamCheck({ email, message }) {
  const lowerMsg = message.toLowerCase();
  const lowerEmail = email.toLowerCase();

  // Keyword check
  if (spamKeywords.some(word => lowerMsg.includes(word))) {
    return { spam: true, reason: "spam keywords detected" };
  }

  // Temporary email check
  if (tempEmailDomains.some(d => lowerEmail.includes(d))) {
    return { spam: true, reason: "temporary email domain" };
  }

  // Very short message
  if (message.length < 10) {
    return { spam: true, reason: "message too short" };
  }

  return { spam: false };
};
