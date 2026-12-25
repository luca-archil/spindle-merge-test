/** A greeting for a name, or for everyone. */
export const greet = (name = "") => `Hello, ${name.trim() || "everyone"}!`;
