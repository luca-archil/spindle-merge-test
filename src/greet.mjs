/** A greeting for a name, or for everyone. */
export const greet = (name = "") => `Hello, ${name.trim() || "everyone"}!`;

/** A goodbye for a name, or for everyone. The ending is "!" unless one is given. */
export const goodbye = (name = "", ending = "!") => `Goodbye, ${name.trim() || "everyone"}${ending}`;
