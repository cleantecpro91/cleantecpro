import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const { email, newPassword, action } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email address is required" }, { status: 400 });
    }

    const trimmedEmail = email.toLowerCase().trim();
    const [user] = await db.select().from(users).where(eq(users.email, trimmedEmail)).limit(1);

    // If customer is resetting their password directly with new password
    if (action === "reset" || newPassword) {
      if (!newPassword || newPassword.length < 6) {
        return NextResponse.json(
          { error: "New password must be at least 6 characters long" },
          { status: 400 }
        );
      }

      if (!user) {
        return NextResponse.json(
          { error: "No account found with this email address." },
          { status: 404 }
        );
      }

      const passwordHash = await bcrypt.hash(newPassword, 10);
      await db
        .update(users)
        .set({ passwordHash, updatedAt: new Date() })
        .where(eq(users.id, user.id));

      return NextResponse.json({
        success: true,
        message: "Password reset successful! You can now log in with your new password.",
      });
    }

    // Step 1: Password reset request - generate token and send confirmation
    if (user) {
      const resetOtp = Math.floor(100000 + Math.random() * 900000).toString();

      try {
        if (process.env.SMTP_HOST && process.env.SMTP_USER) {
          const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_SECURE === "true",
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            },
          });

          await transporter.sendMail({
            from: `"CleanTecPro Support" <${process.env.SMTP_FROM || "support@cleantecpro.com"}>`,
            to: user.email,
            subject: "Password Reset OTP - CleanTecPro",
            text: `Your password reset OTP is: ${resetOtp}. Please use this to reset your password.`,
            html: `<p>Your password reset OTP is: <strong>${resetOtp}</strong>.</p><p>Please use this to reset your password.</p>`,
          });
          console.log(`[EMAIL SENT] Customer Reset OTP ${resetOtp} sent to ${user.email}`);
        } else {
          console.log(`[SIMULATED EMAIL] Customer Reset OTP ${resetOtp} sent to ${user.email}`);
        }
      } catch (mailError) {
        console.error("Mail sending failed:", mailError);
      }

      return NextResponse.json({
        success: true,
        userFound: true,
        demoOtp: resetOtp,
        message: `Password reset verification code and instructions sent to ${trimmedEmail} via Email. You can also reset your password directly below.`,
      });
    } else {
      return NextResponse.json({
        success: true,
        userFound: false,
        message: `If an account is associated with ${trimmedEmail}, reset instructions have been dispatched to your email. Contact CleanTecPro support at 0544410488 for immediate help.`,
      });
    }
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your request. Please try again or call 0544410488." },
      { status: 500 }
    );
  }
}
