import { NextRequest, NextResponse } from "next/server";
import { getArticles, createArticle } from "@/lib/articles";
import { isAdminAuthed } from "@/lib/auth";

export async function GET() {
  const articles = await getArticles();
  return NextResponse.json({ articles });
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthed()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();

  if (!body.title || !body.body || !body.category) {
    return NextResponse.json(
      { error: "Title, category and body are required." },
      { status: 400 }
    );
  }

  const article = await createArticle({
    title: body.title,
    slug: body.slug,
    category: body.category,
    excerpt: body.excerpt || "",
    body: body.body,
    coverImage: body.coverImage || "/images/courtroom-art.jpg",
    author: body.author || "Ali Raza Rao",
    publishedAt: body.publishedAt || new Date().toISOString().slice(0, 10),
    readMinutes: Number(body.readMinutes) || 5,
  });

  return NextResponse.json({ article }, { status: 201 });
}
