import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { practiceAreas } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [row] = await db.select().from(practiceAreas).where(eq(practiceAreas.id, Number(id)));
  if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(row);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();

  const [updated] = await db
    .update(practiceAreas)
    .set({
      slug: body.slug,
      name: body.name,
      eyebrow: body.eyebrow,
      shortDescription: body.shortDescription,
      overview: body.overview,
      processSteps: JSON.stringify(body.processSteps || []),
      faqs: JSON.stringify(body.faqs || []),
      notableMatters: JSON.stringify(body.notableMatters || []),
      heroImage: body.heroImage || null,
      order: body.order ?? 0,
      published: body.published ?? true,
      updatedAt: sql`CURRENT_TIMESTAMP`,
    })
    .where(eq(practiceAreas.id, Number(id)))
    .returning();

  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await db.delete(practiceAreas).where(eq(practiceAreas.id, Number(id)));
  return NextResponse.json({ ok: true });
}
