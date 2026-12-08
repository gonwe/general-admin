const crypto = require("crypto");

const configuredSecret = process.env.JWT_SECRET;
if (configuredSecret && configuredSecret.length < 32) {
  throw new Error("JWT_SECRET must contain at least 32 characters");
}
if (process.env.NODE_ENV === "production" && !configuredSecret) {
  throw new Error("Production requires JWT_SECRET");
}

module.exports = {
  URL: process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/oasystem",
  // Development sessions expire on server restart unless a secret is supplied.
  JWT_SECRET: configuredSecret || crypto.randomBytes(32).toString("hex"),
};
