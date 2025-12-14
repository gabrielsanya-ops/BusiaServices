"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";

export default function SignInPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);

	return (
		<div className="min-h-dvh bg-gray-50">
			{/* Header */}
			<header className="bg-white shadow-sm border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-24">
						<Link href="/" className="flex items-center">
							<div className="flex items-center space-x-2">
								<img src="/groundnut.svg" alt="Groundnut" width={80} height={80} className="drop-shadow" />
								<span className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-green-700 via-blue-600 to-rose-500 text-transparent bg-clip-text [text-shadow:0_1px_0_rgba(0,0,0,0.1)]">
									BUSIA <span className="italic">YEFWE</span>
								</span>
							</div>
						</Link>
						<nav className="flex items-center space-x-4">
							<Link href="/providers" className="text-gray-700 hover:text-green-700">
								Browse Providers
							</Link>
							<Link href="/auth/signin" className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800">
								Sign In
							</Link>
						</nav>
					</div>
				</div>
			</header>

			{/* Back Button */}
			<div className="bg-white border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
					<Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
						<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
						</svg>
						Back to Home
					</Link>
				</div>
			</div>

			{/* Sign In Form */}
			<div className="flex items-center justify-center p-6 py-16">
				<form
					className="w-full max-w-sm space-y-3 bg-white p-8 rounded-lg shadow-sm"
					onSubmit={async (e) => {
						e.preventDefault();
						setError(null);
						const res = await signIn("credentials", {
							email,
							password,
							redirect: true,
							callbackUrl: "/",
						});
						if (res?.error) setError("Invalid credentials");
					}}
				>
					<h1 className="text-2xl font-semibold text-center mb-6">Sign in</h1>
					{error && <p className="text-red-600 text-sm">{error}</p>}
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="Email"
						className="w-full border rounded px-3 py-2"
						required
					/>
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="Password"
						className="w-full border rounded px-3 py-2"
						required
					/>
					<button className="w-full bg-green-700 text-white rounded py-2">Sign in</button>
				</form>
			</div>
		</div>
	);
}
