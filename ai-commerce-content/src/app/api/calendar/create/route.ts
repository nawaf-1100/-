import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { google } from "googleapis";

export async function POST(req: NextRequest) {
	const session = await getServerSession(authOptions);
	if (!session?.accessToken) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const { title, description, start, end } = (await req.json()) as {
		title: string;
		description?: string;
		start: string;
		end: string;
	};

	try {
		const auth = new google.auth.OAuth2();
		auth.setCredentials({ access_token: session.accessToken });
		const calendar = google.calendar({ version: "v3", auth });
		const event = await calendar.events.insert({
			calendarId: "primary",
			requestBody: {
				summary: title,
				description,
				start: { dateTime: start },
				end: { dateTime: end },
			},
		});
		return NextResponse.json({ id: event.data.id, htmlLink: event.data.htmlLink });
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : "Failed to create event";
		return NextResponse.json({ error: message }, { status: 500 });
	}
}
