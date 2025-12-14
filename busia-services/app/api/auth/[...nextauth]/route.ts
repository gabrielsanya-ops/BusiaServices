import NextAuth, { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/app/lib/prisma";
import bcrypt from "bcrypt";
import { z } from "zod";

const credentialsSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
});

export const authOptions: NextAuthOptions = {
	adapter: PrismaAdapter(prisma) as any,
	session: { strategy: "jwt" },
	providers: [
		Credentials({
			name: "Email and Password",
			credentials: {
				email: { label: "Email", type: "email" },
				password: { label: "Password", type: "password" },
			},
			async authorize(raw) {
				try {
					const { email, password } = credentialsSchema.parse(raw ?? {});
					const user = await prisma.user.findUnique({ where: { email } });
					if (!user || !user.passwordHash) return null;
					const ok = await bcrypt.compare(password, user.passwordHash);
					if (!ok) return null;
					return { id: user.id, name: user.name ?? null, email: user.email } as any;
				} catch {
					return null;
				}
			},
		}),
	],
	callbacks: {
		async jwt({ token, user }) {
			if (user) {
				const dbUser = await prisma.user.findUnique({ where: { id: user.id as string } });
				token.role = dbUser?.role ?? "USER";
			}
			return token;
		},
		async session({ session, token }) {
			(session.user as any).role = token.role;
			return session;
		},
	},
	pages: { signIn: "/auth/signin" },
	secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
