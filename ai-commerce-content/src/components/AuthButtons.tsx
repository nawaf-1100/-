"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthButtons() {
	const { data: session, status } = useSession();
	const loading = status === "loading";
	return (
		<div className="flex items-center gap-2">
			{loading ? (
				<span className="text-sm text-gray-500">…</span>
			) : session ? (
				<>
					<span className="text-sm">مرحباً {session.user?.name ?? session.user?.email}</span>
					<button className="rounded border px-3 py-1" onClick={() => signOut()}>تسجيل الخروج</button>
				</>
			) : (
				<button className="rounded border px-3 py-1" onClick={() => signIn("google")}>تسجيل الدخول عبر Google</button>
			)}
		</div>
	);
}

