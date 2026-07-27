import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { categories, subcategories } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const cats = await db.select().from(categories).orderBy(desc(categories.createdAt)).limit(100);
    const subs = await db.select().from(subcategories).orderBy(desc(subcategories.createdAt)).limit(500);
    return NextResponse.json({ categories: cats, subcategories: subs });
  } catch (error) {
    console.error("Fetch categories error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, name, slug, description, icon, categoryId } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Name and slug are required" }, { status: 400 });
    }

    if (type === "subcategory") {
      if (!categoryId) {
        return NextResponse.json({ error: "Category ID required for subcategory" }, { status: 400 });
      }
      const [sub] = await db
        .insert(subcategories)
        .values({
          name,
          slug: slug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
          categoryId,
          description: description || "",
          isActive: true,
        })
        .returning();
      return NextResponse.json(sub, { status: 201 });
    }

    const [cat] = await db
      .insert(categories)
      .values({
        name,
        slug: slug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
        description: description || "",
        icon: icon || "Sparkles",
        isActive: true,
      })
      .returning();

    return NextResponse.json(cat, { status: 201 });
  } catch (error) {
    console.error("Create category error:", error);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, type, name, slug, description, icon, isActive } = body;
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    if (type === "subcategory") {
      const updateData: Record<string, unknown> = {};
      if (name) updateData.name = name;
      if (slug) updateData.slug = slug;
      if (description !== undefined) updateData.description = description;
      if (isActive !== undefined) updateData.isActive = isActive;

      const [updated] = await db
        .update(subcategories)
        .set(updateData)
        .where(eq(subcategories.id, id))
        .returning();
      return NextResponse.json(updated);
    }

    const updateData: Record<string, unknown> = {};
    if (name) updateData.name = name;
    if (slug) updateData.slug = slug;
    if (description !== undefined) updateData.description = description;
    if (icon) updateData.icon = icon;
    if (isActive !== undefined) updateData.isActive = isActive;

    const [updated] = await db
      .update(categories)
      .set(updateData)
      .where(eq(categories.id, id))
      .returning();
    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update category error:", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id, type } = await request.json();
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    if (type === "subcategory") {
      await db.delete(subcategories).where(eq(subcategories.id, id));
    } else {
      await db.delete(categories).where(eq(categories.id, id));
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete category error:", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
