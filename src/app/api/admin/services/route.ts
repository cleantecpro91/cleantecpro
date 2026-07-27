import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { services, categories } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const all = await db.select().from(services).orderBy(desc(services.createdAt)).limit(500);
    return NextResponse.json(all);
  } catch (error) {
    console.error("Fetch services error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      slug,
      categoryId,
      subcategoryId,
      shortDescription,
      description,
      startingPrice,
      priceUnit,
      durationEstimate,
      isFeatured,
      isPopular,
    } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Name and slug are required" }, { status: 400 });
    }

    let targetCategoryId = categoryId;
    if (!targetCategoryId) {
      const [firstCat] = await db.select().from(categories).limit(1);
      if (firstCat) {
        targetCategoryId = firstCat.id;
      } else {
        const [newCat] = await db
          .insert(categories)
          .values({ name: "General Services", slug: "general-services" })
          .returning();
        targetCategoryId = newCat.id;
      }
    }

    const [created] = await db
      .insert(services)
      .values({
        name,
        slug: slug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
        categoryId: targetCategoryId,
        subcategoryId: subcategoryId || null,
        shortDescription: shortDescription || "",
        description: description || shortDescription || "",
        startingPrice: startingPrice ? String(startingPrice) : "150.00",
        priceUnit: priceUnit || "per service",
        durationEstimate: durationEstimate || "1-2 hours",
        isFeatured: Boolean(isFeatured),
        isPopular: Boolean(isPopular),
        isActive: true,
      })
      .returning();

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("Create service error:", error);
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...rest } = body;
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    const d: Record<string, unknown> = { updatedAt: new Date() };
    if (rest.name !== undefined) d.name = rest.name;
    if (rest.slug !== undefined) d.slug = rest.slug;
    if (rest.startingPrice !== undefined) d.startingPrice = String(rest.startingPrice);
    if (rest.shortDescription !== undefined) d.shortDescription = rest.shortDescription;
    if (rest.description !== undefined) d.description = rest.description;
    if (rest.priceUnit !== undefined) d.priceUnit = rest.priceUnit;
    if (rest.durationEstimate !== undefined) d.durationEstimate = rest.durationEstimate;
    if (rest.isActive !== undefined) d.isActive = rest.isActive;
    if (rest.isFeatured !== undefined) d.isFeatured = rest.isFeatured;
    if (rest.isPopular !== undefined) d.isPopular = rest.isPopular;

    const [u] = await db.update(services).set(d).where(eq(services.id, id)).returning();
    return NextResponse.json(u);
  } catch (error) {
    console.error("Update service error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    await db.delete(services).where(eq(services.id, id));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete service error:", error);
    return NextResponse.json({ error: "Failed to delete service" }, { status: 500 });
  }
}
