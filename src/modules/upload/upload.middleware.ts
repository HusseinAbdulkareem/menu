import { randomUUID } from "crypto";
import fs from "fs";
import multer from "multer";
import path from "path";
import { ApiError } from "../../utils/ApiError";

const UPLOAD_BASE = path.join(process.cwd(), "uploads");
const UPLOAD_FOLDERS = ["logos", "covers", "products"] as const;

// Ensure all upload directories exist on startup
UPLOAD_FOLDERS.forEach((folder) => {
  fs.mkdirSync(path.join(UPLOAD_BASE, folder), { recursive: true });
});

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const fileFilter: multer.Options["fileFilter"] = (_req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(ApiError.badRequest("Only jpg, jpeg, png, webp images are allowed"));
  }
};

function createUploader(folder: (typeof UPLOAD_FOLDERS)[number]) {
  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, path.join(UPLOAD_BASE, folder));
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${randomUUID()}${ext}`);
    },
  });

  return multer({ storage, limits: { fileSize: MAX_FILE_SIZE }, fileFilter });
}

export const logoUploader = createUploader("logos");
export const coverUploader = createUploader("covers");
export const productUploader = createUploader("products");
