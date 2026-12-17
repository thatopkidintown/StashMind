import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { prisma } from "@/lib/prisma";
import { USER_COOKIE_NAME } from "@/lib/current-user";

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const mode = body.mode === "signin" ? "signin" : "signup";
    const username = String(body.username || "").trim();
    const password = String(body.password || "");

    if (!username) {
      return NextResponse.json(
        { error: "Please enter a username." },
        { status: 400 }
      );
    }
    if (password.length < 4) {
      return NextResponse.json(
        { error: "Password must be at least 4 characters." },
        { status: 400 }
      );
    }

    const normalized = username.toLowerCase();
    const passwordHash = hashPassword(password);

    const existing = await prisma.userAccount.findUnique({
      where: { username: normalized },
    });

    if (mode === "signup") {
      if (existing) {
        return NextResponse.json(
          { error: "That username already exists. Please sign in instead." },
          { status: 409 }
        );
      }
      await prisma.userAccount.create({
        data: {
          username: normalized,
          passwordHash,
        },
      });
      await prisma.userState.upsert({
        where: { id: `user:${normalized}` },
        update: {},
        create: { id: `user:${normalized}` },
      });
      const res = NextResponse.json({ ok: true, username });
      res.cookies.set(USER_COOKIE_NAME, `user:${normalized}`, {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30,
      });
      return res;
    }

    // mode === "signin"
    if (!existing) {
      return NextResponse.json(
        { error: "Account not found. Please create an account first." },
        { status: 404 }
      );
    }
    if (existing.passwordHash !== passwordHash) {
      return NextResponse.json(
        { error: "Incorrect password for this account." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ ok: true, username });
    res.cookies.set(USER_COOKIE_NAME, `user:${normalized}`, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch (error) {
    console.error("POST /api/auth failed:", error);
    return NextResponse.json(
      { error: "Authentication failed. Please try again." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const username = String(body.username || "").trim().toLowerCase();
    const email = String(body.email || "").trim();
    if (!username || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    await prisma.userAccount.update({
      where: { username },
      data: { email },
    });
    return NextResponse.json({ ok: true, email });
  } catch (error) {
    console.error("PATCH /api/auth failed:", error);
    return NextResponse.json(
      { error: "Failed to save email." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(USER_COOKIE_NAME);
  return res;
}
