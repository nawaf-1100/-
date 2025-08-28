"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const schema = z.object({
	productTitle: z.string().min(2),
	brand: z.string().optional(),
	features: z.string().optional(),
	voice: z.enum(["neutral", "friendly", "luxury", "playful"]).default("neutral"),
	target: z.enum(["facebook", "instagram", "tiktok", "google-shopping", "product-page"]).default("product-page"),
});

type FormValues = z.infer<typeof schema>;

export default function GeneratorForm() {
	const [content, setContent] = useState<string>("");
	const [loading, setLoading] = useState(false);
	const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
		resolver: zodResolver(schema),
		defaultValues: { voice: "neutral", target: "product-page" },
	});

	const onSubmit = async (values: FormValues) => {
		setLoading(true);
		setContent("");
		try {
			const features = (values.features ?? "").split(/\n|,|；|؛/).map(s => s.trim()).filter(Boolean);
			const res = await fetch("/api/generate", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...values, features, language: "ar" }),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || "Failed");
			setContent(data.content);
		} catch (e: unknown) {
			const message = e instanceof Error ? e.message : "حدث خطأ غير متوقع";
			setContent(`خطأ: ${message}`);
		} finally {
			setLoading(false);
		}
	};

	const createCalendarEvent = async () => {
		if (!content) return;
		const now = new Date();
		const end = new Date(now.getTime() + 60 * 60 * 1000);
		const res = await fetch("/api/calendar/create", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				title: "نشر محتوى المنتج",
				description: content.slice(0, 7000),
				start: now.toISOString(),
				end: end.toISOString(),
			}),
		});
		const data = await res.json();
		alert(res.ok ? `تم إنشاء الحدث: ${data.htmlLink ?? data.id}` : `فشل إنشاء الحدث: ${data.error}`);
	};

	return (
		<div className="w-full max-w-2xl">
			<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
				<div>
					<label className="block text-sm font-medium">اسم المنتج</label>
					<input className="mt-1 w-full rounded border p-2" placeholder="مثال: ساعة ذكية مضادة للماء" {...register("productTitle")} />
					{errors.productTitle && <p className="text-red-600 text-sm">{errors.productTitle.message}</p>}
				</div>
				<div>
					<label className="block text-sm font-medium">العلامة التجارية</label>
					<input className="mt-1 w-full rounded border p-2" placeholder="مثال: سمارتيك" {...register("brand")} />
				</div>
				<div>
					<label className="block text-sm font-medium">المزايا الرئيسية (سطر لكل ميزة)</label>
					<textarea className="mt-1 w-full rounded border p-2 h-28" placeholder={"بطارية طويلة\nشاشة AMOLED\nGPS مدمج"} {...register("features")} />
				</div>
				<div className="grid grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium">النبرة</label>
						<select className="mt-1 w-full rounded border p-2" {...register("voice")}>
							<option value="neutral">محايدة</option>
							<option value="friendly">ودية</option>
							<option value="luxury">فاخرة</option>
							<option value="playful">مرحة</option>
						</select>
					</div>
					<div>
						<label className="block text-sm font-medium">القناة</label>
						<select className="mt-1 w-full rounded border p-2" {...register("target")}>
							<option value="product-page">صفحة المنتج</option>
							<option value="facebook">فيسبوك</option>
							<option value="instagram">إنستغرام</option>
							<option value="tiktok">تيك توك</option>
							<option value="google-shopping">Google Shopping</option>
						</select>
					</div>
				</div>
				<button disabled={loading} className="rounded bg-black text-white px-4 py-2 disabled:opacity-50">
					{loading ? "جارٍ التوليد..." : "توليد المحتوى"}
				</button>
			</form>

			{content && (
				<div className="mt-6 space-y-3">
					<div className="flex items-center justify-between">
						<h3 className="text-lg font-semibold">الناتج</h3>
						<div className="space-x-2 rtl:space-x-reverse">
							<button onClick={() => navigator.clipboard.writeText(content)} className="rounded border px-3 py-1">نسخ</button>
							<button onClick={createCalendarEvent} className="rounded border px-3 py-1">إنشاء حدث في التقويم</button>
						</div>
					</div>
					<pre className="whitespace-pre-wrap rounded border p-3 bg-white">{content}</pre>
				</div>
			)}
		</div>
	);
}

