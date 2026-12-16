const BYTES_PER_MEGABYTE = 1024 * 1024;
const MAX_INITIALS = 3;
const HTTP_URL_PATTERN = /^https?:\/\/\S+$/;

export const IMAGE_FILE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const PDF_FILE_TYPES = ["application/pdf"];
export const MAX_IMAGE_MEGABYTES = 3;
export const MAX_PDF_MEGABYTES = 5;

export const getInitials = (fullName) =>
  (fullName || "")
    .split(/\s+/)
    .filter((word) => word !== "")
    .slice(0, MAX_INITIALS)
    .map((word) => word[0].toUpperCase())
    .join("");

export const isHttpUrl = (value) => HTTP_URL_PATTERN.test(value || "");

export const readFileAsDataUrl = (file, allowedTypes, maxMegabytes) =>
  new Promise((resolve, reject) => {
    if (!allowedTypes.includes(file.type)) {
      reject(new Error("Invalid file format."));
      return;
    }
    if (file.size > maxMegabytes * BYTES_PER_MEGABYTE) {
      reject(new Error(`The file exceeds ${maxMegabytes} MB.`));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("The file could not be read."));
    reader.readAsDataURL(file);
  });

export const splitTags = (text) =>
  text
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag !== "");
