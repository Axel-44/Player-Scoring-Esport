/**
 * frontend/src/utils/profileValidation.js
 * Utilitas sanitasi & validasi input profil untuk role Player dan Manager
 * (Usia, Asal Kota/Domisili, Tahun Berdiri, dan No. WhatsApp Regional Indonesia).
 */

/**
 * Hanya mengizinkan digit angka (0-9) untuk input usia, maksimal 2 digit.
 */
export const sanitizeAgeInput = (value) => {
  return String(value ?? "").replace(/\D/g, "").slice(0, 2);
};

/**
 * Validasi usia (10 - 99 tahun, tidak boleh negatif atau huruf).
 */
export const validateAge = (value, { required = false } = {}) => {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) {
    return required ? "Usia wajib diisi." : "";
  }
  if (!/^\d+$/.test(trimmed)) {
    return "Usia hanya boleh diisi angka positif (tanpa huruf atau tanda minus).";
  }
  const num = Number(trimmed);
  if (num < 10 || num > 99) {
    return "Usia harus berada di rentang 10 hingga 99 tahun.";
  }
  return "";
};

/**
 * Hanya mengizinkan huruf, spasi, koma, dan titik untuk input asal kota/domisili.
 * Menghapus angka (0-9), tanda minus (-), dan simbol lainnya.
 */
export const sanitizeCityInput = (value) => {
  return String(value ?? "").replace(/[^a-zA-Z\s,.]/g, "");
};

/**
 * Validasi asal kota/domisili (hanya huruf, tanpa angka atau tanda minus).
 */
export const validateCity = (
  value,
  { required = false, label = "Asal Kota / Domisili" } = {}
) => {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) {
    return required ? `${label} wajib diisi.` : "";
  }
  if (/[0-9-]/.test(trimmed) || !/^[a-zA-Z\s,.]+$/.test(trimmed)) {
    return `${label} hanya boleh berisi huruf (tidak boleh angka atau tanda minus).`;
  }
  if (!/[a-zA-Z]{2,}/.test(trimmed)) {
    return `${label} harus berisi minimal 2 huruf yang valid.`;
  }
  return "";
};

/**
 * Sanitasi input No. WhatsApp Indonesia:
 * Hanya mengizinkan '+' di karakter pertama dan digit angka (0-9).
 * Maksimal 13 digit untuk awalan 08..., atau + dan 14 digit untuk awalan +628...
 */
export const sanitizeIndonesianWhatsAppInput = (value) => {
  const raw = String(value ?? "").trimStart();
  const hasLeadingPlus = raw.startsWith("+");
  const digits = raw.replace(/\D/g, "");
  const maxDigits = hasLeadingPlus ? 14 : 13;
  return (hasLeadingPlus ? "+" : "") + digits.slice(0, maxDigits);
};

/**
 * Validasi No. WhatsApp Regional Indonesia:
 * - Harus diawali '08' atau '+62' (diikuti '8')
 * - Panjang nomor setara 10 hingga 13 digit (format lokal 08...)
 */
export const validateIndonesianWhatsApp = (
  value,
  { required = false, label = "No. WhatsApp" } = {}
) => {
  const cleaned = String(value ?? "").replace(/[\s-]/g, "").trim();
  if (!cleaned) {
    return required ? `${label} wajib diisi.` : "";
  }

  if (!cleaned.startsWith("08") && !cleaned.startsWith("+62")) {
    return `${label} harus diawali dengan 08 atau +62 (khusus regional Indonesia).`;
  }

  if (cleaned.startsWith("+62") && !cleaned.startsWith("+628")) {
    return `${label} dengan awalan +62 harus diikuti angka 8 (contoh: +6281234567890).`;
  }

  // Konversi +62... ke 0... untuk menghitung panjang standar 10-13 digit provider Indonesia
  const localEquivalent = cleaned.startsWith("+62")
    ? "0" + cleaned.slice(3)
    : cleaned;

  if (!/^\d+$/.test(localEquivalent)) {
    return `${label} hanya boleh berisi angka (atau tanda + di awal untuk +62).`;
  }

  if (localEquivalent.length < 10 || localEquivalent.length > 13) {
    return `${label} harus terdiri dari 10 hingga 13 digit (setara format 08... sesuai provider Indonesia).`;
  }

  return "";
};

/**
 * Sanitasi input Tahun Berdiri (hanya 4 digit angka).
 */
export const sanitizeYearInput = (value) => {
  return String(value ?? "").replace(/\D/g, "").slice(0, 4);
};

/**
 * Validasi Tahun Berdiri (4 digit angka yang wajar).
 */
export const validateYear = (value, { required = false } = {}) => {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) {
    return required ? "Tahun berdiri wajib diisi." : "";
  }
  const currentYear = new Date().getFullYear();
  if (!/^\d{4}$/.test(trimmed)) {
    return "Tahun berdiri harus berupa 4 digit angka (contoh: 2024).";
  }
  const year = Number(trimmed);
  if (year < 1990 || year > currentYear) {
    return `Tahun berdiri harus antara 1990 hingga ${currentYear}.`;
  }
  return "";
};
