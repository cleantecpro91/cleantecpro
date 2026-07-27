import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { admins } from "@/db/schema";
import { verifyPassword, createSession, hashPassword } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    const trimmedEmail = email.toLowerCase().trim();

    // Check if any admin exists in the database
    let [admin] = await db.select().from(admins).where(eq(admins.email, trimmedEmail)).limit(1);

    // If no admin exists in DB and credentials match default, auto-seed default admin
    if (!admin) {
      const allAdmins = await db.select().from(admins).limit(1);
      if (allAdmins.length === 0 && (trimmedEmail === "admin@cleantecpro.com" || trimmedEmail === "admin@cleantec.com")) {
        const initialHash = await hashPassword(password);
        const [seeded] = await db
          .insert(admins)
          .values({
            name: "Super Admin",
            email: trimmedEmail,
            passwordHash: initialHash,
            role: "super_admin",
            isActive: true,
          })
          .returning();
        admin = seeded;
      }
    }

    if (!admin || !admin.isActive) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const valid = await verifyPassword(password, admin.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    await createSession(admin.id, true);

    return NextResponse.json({
      success: true,
      admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
