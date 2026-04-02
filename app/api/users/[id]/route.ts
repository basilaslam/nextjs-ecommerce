import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const session = await auth.api.getSession({ headers: req.headers });

  try {
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const user = await db.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ user });
  } catch (error) {
    console.error("Error getting user:", error);
    return NextResponse.json({
      success: false,
      error: "Internal Server Error",
    });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const session = await auth.api.getSession({ headers: req.headers });

  try {
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    // Delete related sessions and accounts first
    await db.session.deleteMany({ where: { userId: id } });
    await db.account.deleteMany({ where: { userId: id } });
    const user = await db.user.delete({ where: { id } });

    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ error: "Error deleting user", status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const session = await auth.api.getSession({ headers: req.headers });

  try {
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const { isAdmin } = await req.json();
    const role = isAdmin === "Admin" ? "admin" : "user";

    const user = await db.user.update({
      where: { id },
      data: { role },
    });

    return NextResponse.json({ user });
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json({
      success: false,
      error: "Internal Server Error",
    });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const session = await auth.api.getSession({ headers: req.headers });

  try {
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const { name } = await req.json();

    const user = await db.user.update({
      where: { id },
      data: { name },
    });

    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ error: "Error updating user", status: 500 });
  }
}
