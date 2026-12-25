/** A greeting for a name, or for everyone. The ending is "!" unless one is given. */
export const greet = (name = "", ending = "!") => `Hello, ${name.trim() || "everyone"}${ending}`;

/** A goodbye for a name, or for everyone. */
export const goodbye = (name = "") => `Goodbye, ${name.trim() || "everyone"}!`;
