import { NextRequest, NextResponse } from "next/server";
import { getOpenAI } from "@/lib/openai";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, description, priceCents, language = "ar", type = "DESCRIPTION" } = body ?? {};

    if (!title) {
      return NextResponse.json({ error: "Missing title" }, { status: 400 });
    }

    const prompt = buildPrompt({ title, description, priceCents, language, type });
    const openai = getOpenAI();

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an expert e-commerce copywriter. Output only the final copy." },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content ?? "";
    return NextResponse.json({ content });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? "Unknown error" }, { status: 500 });
  }
}

function buildPrompt({ title, description, priceCents, language, type }: { title: string; description?: string; priceCents?: number; language: string; type: string; }) {
  const price = typeof priceCents === "number" ? `${(priceCents / 100).toFixed(2)} USD` : undefined;
  return [
    `Language: ${language}`,
    `Type: ${type}`,
    `Product: ${title}`,
    description ? `Details: ${description}` : undefined,
    price ? `Price: ${price}` : undefined,
    "Constraints: Keep it concise, persuasive, and tailored for online shoppers.",
  ].filter(Boolean).join("\n");
}
