import type { NextAuthOptions, User, Account } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

type JWTWithGoogle = {
	accessToken?: string;
	refreshToken?: string;
	expiresAt?: number;
	user?: User;
	name?: string | null;
	email?: string | null;
	picture?: string | null;
};

type GoogleTokenRefreshResponse = {
	access_token?: string;
	expires_in?: number;
	refresh_token?: string;
	token_type?: string;
	scope?: string;
};

async function refreshGoogleAccessToken(token: JWTWithGoogle): Promise<JWTWithGoogle> {
	try {
		if (!token.refreshToken) return token;
		const params = new URLSearchParams({
			client_id: process.env.GOOGLE_CLIENT_ID || "",
			client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
			grant_type: "refresh_token",
			refresh_token: token.refreshToken,
		});
		const response = await fetch("https://oauth2.googleapis.com/token", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: params.toString(),
		});
		const refreshed = (await response.json()) as GoogleTokenRefreshResponse;
		if (!response.ok) {
			return { ...token, expiresAt: Date.now() + 60_000 };
		}
		return {
			...token,
			accessToken: refreshed.access_token,
			expiresAt: Date.now() + (refreshed.expires_in ? refreshed.expires_in * 1000 : 3_600_000),
			refreshToken: refreshed.refresh_token ?? token.refreshToken,
		};
	} catch {
		return { ...token, expiresAt: Date.now() + 60_000 };
	}
}

export const authOptions: NextAuthOptions = {
	session: { strategy: "jwt" },
	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID || "",
			clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
			authorization: {
				params: {
					scope: "openid email profile https://www.googleapis.com/auth/calendar.events",
					access_type: "offline",
					prompt: "consent",
				},
			},
		}),
	],
	callbacks: {
		async jwt({ token, account, user }) {
			const t = token as unknown as JWTWithGoogle;
			if (account) {
				const oauth = account as Account & { access_token?: string; refresh_token?: string; expires_at?: number };
				return {
					...t,
					accessToken: oauth.access_token,
					refreshToken: oauth.refresh_token ?? t.refreshToken,
					expiresAt: oauth.expires_at ? oauth.expires_at * 1000 : Date.now() + 3_600_000,
					user: user ?? t.user,
					name: user?.name ?? t.name ?? null,
					email: user?.email ?? t.email ?? null,
					picture: user?.image ?? t.picture ?? null,
				};
			}
			if (!t.expiresAt || Date.now() >= t.expiresAt - 60_000) {
				return await refreshGoogleAccessToken(t);
			}
			return t;
		},
		async session({ session, token }) {
			const t = token as unknown as JWTWithGoogle;
			session.accessToken = t.accessToken;
			session.expiresAt = t.expiresAt;
			return session;
		},
	},
};

export type { JWTWithGoogle };
