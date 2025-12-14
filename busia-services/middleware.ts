import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const ADMIN_PATHS = [/^\/admin(\/.*)?$/];
const PROVIDER_PORTAL = /^\/provider(\/.*)?$/;

export async function middleware(req: NextRequest) {
	const { pathname } = req.nextUrl;

	const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
	const role = (token?.role as string | undefined) ?? "";

	// Admin routes
	if (ADMIN_PATHS.some((r) => r.test(pathname))) {
		if (role !== "ADMIN") {
			return NextResponse.redirect(new URL("/", req.url));
		}
	}

	// Provider portal requires PROVIDER and both verified+canList will be checked server-side
	if (PROVIDER_PORTAL.test(pathname)) {
		if (role !== "PROVIDER" && role !== "ADMIN") {
			return NextResponse.redirect(new URL("/", req.url));
		}
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/admin/:path*", "/provider/:path*"],
};
