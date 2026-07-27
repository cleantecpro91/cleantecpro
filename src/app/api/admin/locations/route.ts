import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { emirates, cities } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const ems = await db.select().from(emirates).orderBy(desc(emirates.createdAt)).limit(50);
    const cts = await db.select().from(cities).orderBy(desc(cities.createdAt)).limit(500);
    return NextResponse.json({ emirates: ems, cities: cts });
  } catch (error) {
    console.error("Fetch locations error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, name, slug, emirateId, description } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Name and slug required" }, { status: 400 });
    }

    if (type === "emirate") {
      const [em] = await db
        .insert(emirates)
        .values({
          name,
          slug: slug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
          description: description || "",
          isActive: true,
        })
        .returning();
      return NextResponse.json(em, { status: 201 });
    }

    let targetEmirateId = emirateId;
    if (!targetEmirateId) {
      const [firstEm] = await db.select().from(emirates).limit(1);
      if (firstEm) {
        targetEmirateId = firstEm.id;
      }
    }

    if (!targetEmirateId) {
      return NextResponse.json({ error: "Emirate ID required" }, { status: 400 });
    }

    const [city] = await db
      .insert(cities)
      .values({
        name,
        slug: slug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
        emirateId: targetEmirateId,
        description: description || "",
        isActive: true,
      })
      .returning();

    return NextResponse.json(city, { status: 201 });
  } catch (error) {
    console.error("Create location error:", error);
    return NextResponse.json({ error: "Failed to create location" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id, type } = await request.json();
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    if (type === "emirate") {
      await db.delete(emirates).where(eq(emirates.id, id));
    } else {
      await db.delete(cities).where(eq(cities.id, id));
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete location error:", error);
    return NextResponse.json({ error: "Failed to delete location" }, { status: 500 });
  }
}
