import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { practiceAreas } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { asc } from "drizzle-orm";

export async function GET() {
  const rows = await db.select().from(practiceAreas).orderBy(asc(practiceAreas.order));
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  if (!body.slug || !body.name) {
    return NextResponse.json({ error: "Slug and name are required." }, { status: 400 });
  }

  const [created] = await db
    .insert(practiceAreas)
    .values({
      slug: body.slug,
      name: body.name,
      eyebrow: body.eyebrow || "Practice Area",
      shortDescription: body.shortDescription || "",
      overview: body.overview || "",
      processSteps: JSON.stringify(body.processSteps || []),
      faqs: JSON.stringify(body.faqs || []),
      notableMatters: JSON.stringify(body.notableMatters || []),
      heroImage: body.heroImage || null,
      order: body.order ?? 0,
      published: body.published ?? true,
    })
    .returning();

  return NextResponse.json(created, { status: 201 });
}
