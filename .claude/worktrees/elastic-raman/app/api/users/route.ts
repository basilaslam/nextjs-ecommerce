import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const session = await auth.api.getSession({ headers: req.headers });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const users = await db.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ user: users });
  } catch (error) {
    console.error("Error getting users:", error);
    return NextResponse.json({
      success: false,
      error: "Internal Server Error",
    });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({ headers: req.headers });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const { email, password, isAdmin, userName } = await req.json();

    const role = isAdmin === "Admin" ? "admin" : "user";

    const result = await auth.api.signUpEmail({
      body: {
        name: userName,
        email,
        password,
      },
    });

    if (result?.user) {
      await db.user.update({
        where: { id: result.user.id },
        data: { role },
      });
    }

    return NextResponse.json({ user: result?.user });
  } catch (error) {
    return NextResponse.json({ error: "Error creating user", status: 500 });
  }
}
