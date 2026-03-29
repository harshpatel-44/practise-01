import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");

/** Absolute uploads directory; override with UPLOAD_DIR for a mounted volume in production. */
export const UPLOADS_DIR = process.env.UPLOAD_DIR
  ? path.resolve(process.env.UPLOAD_DIR)
  : path.join(projectRoot, "uploads");

fs.mkdirSync(UPLOADS_DIR, { recursive: true });
