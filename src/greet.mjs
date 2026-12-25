/** A greeting for a name, or for everyone. */
export const greet = (name = "") => `Hello, ${name.trim() || "everyone"}!`;

/** A goodbye for a name, or for everyone. */
export const goodbye = (name = "") => `Goodbye, ${name.trim() || "everyone"}!`;
