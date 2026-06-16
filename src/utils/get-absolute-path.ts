/**
 * This function takes a path string and converts it into an absolute path relative to the current user's home directory when appropriate.
 **/

import os from "os";
import { resolve } from "path";

export const expandTilde = (path: string): string => {
  const trimmed = path.trim();
  if (trimmed.startsWith("~")) return trimmed.replace("~", os.homedir());
  if (trimmed.startsWith("/")) return trimmed; // already absolute, leave as-is
  return resolve(os.homedir(), trimmed); // relative input, assume relative to home
};
