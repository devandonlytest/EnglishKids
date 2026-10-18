import { describe, expect, it } from "vitest";
import { generateToken, verifyToken, comparePassword, hashPassword } from "./auth";
import { UserRole } from "@prisma/client";

describe("Auth Module", () => {
  it("hashes and compares password correctly", async () => {
    const raw = "SuperSecret123!";
    const hash = await hashPassword(raw);
    expect(hash).not.toBe(raw);
    const valid = await comparePassword(raw, hash);
    expect(valid).toBe(true);
    const invalid = await comparePassword("WrongPass", hash);
    expect(invalid).toBe(false);
  });

  it("generates and verifies valid JWT token", () => {
    const payload = {
      userId: "test-user-123",
      email: "test@eduforkids.com",
      displayName: "Little Sammy",
      role: UserRole.STUDENT,
    };

    const token = generateToken(payload);
    expect(typeof token).toBe("string");
    expect(token.length).toBeGreaterThan(20);

    const verified = verifyToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.userId).toBe(payload.userId);
    expect(verified?.role).toBe(UserRole.STUDENT);
  });

  it("rejects invalid token", () => {
    const invalid = verifyToken("malformed.token.string");
    expect(invalid).toBeNull();
  });
});
