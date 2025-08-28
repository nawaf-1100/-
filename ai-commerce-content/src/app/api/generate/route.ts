import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import OpenAI from "openai";

const schema = z.object({
	productTitle: z.string().min(2),
	brand: z.string().optional(),
	features: z.array(z.string()).default([]),
	voice: z.enum(["neutral", "friendly", "luxury", "playful"]).default("neutral"),
	target: z.enum(["facebook", "instagram", "tiktok", "google-shopping", "product-page"]).default("product-page"),
	language: z.string().default("ar"),
});

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const input = schema.parse(body);
		const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

		const prompt = `أنت مساعد تسويق إلكتروني. أنشئ محتوى عربي مخصص لمنتج متجر إلكتروني.
المنتج: ${input.productTitle}
العلامة التجارية: ${input.brand ?? "غير محدد"}
المزايا: ${input.features.join(" • ")}
النبرة: ${input.voice}
القناة: ${input.target}

أعد: عنوان جذاب، وصف من فقرتين، 5 نقاط بيع، 10 وسوم هاشتاق مناسبة، وCTA واحد. اكتب بصياغة ${input.language}. استخدم صياغة خالية من الرموز التعبيرية ما لم تكن مناسبة.
`;

		const response = await openai.chat.completions.create({
			model: "gpt-4o-mini",
			messages: [
				{ role: "system", content: "أنت خبير تسويق لإنشاء محتوى تجارة إلكترونية عالي التحويل." },
				{ role: "user", content: prompt },
			],
			temperature: 0.7,
		});
		const text = response.choices[0]?.message?.content ?? "";
		return NextResponse.json({ content: text });
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : "Invalid request";
		return NextResponse.json({ error: message }, { status: 400 });
	}
}
