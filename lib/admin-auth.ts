import { createHash, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE = "aquaflow_admin";

export function isAdminPasswordConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function getAdminToken() {
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    return null;
  }

  return createHash("sha256")
    .update(`technical-product-landing:${password}`)
    .digest("hex");
}

export function isValidAdminToken(token?: string) {
  const expected = getAdminToken();

  if (!expected || !token) {
    return false;
  }

  const expectedBuffer = Buffer.from(expected);
  const tokenBuffer = Buffer.from(token);

  return (
    expectedBuffer.length === tokenBuffer.length &&
    timingSafeEqual(expectedBuffer, tokenBuffer)
  );
}

export function isValidAdminPassword(password: string) {
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected) {
    return false;
  }

  const expectedHash = createHash("sha256").update(expected).digest();
  const suppliedHash = createHash("sha256").update(password).digest();

  return timingSafeEqual(expectedHash, suppliedHash);
}
