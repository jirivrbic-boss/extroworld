"use client";

import { useState } from "react";
import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { authErrorMessage } from "@/lib/authErrors";

const inputClass =
	"rounded border border-white/15 bg-black px-3 py-2 text-sm text-white placeholder:text-zinc-500";

export default function LoginForm() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [info, setInfo] = useState<string | null>(null);

	const run = async (action: () => Promise<unknown>, done?: string) => {
		setError(null);
		setInfo(null);
		setBusy(true);
		try {
			await action();
			if (done) setInfo(done);
		} catch (e) {
			setError(authErrorMessage(e));
		} finally {
			setBusy(false);
		}
	};

	return (
		<form
			className="rounded-lg border border-white/10 bg-zinc-900 p-6"
			onSubmit={(e) => {
				e.preventDefault();
				void run(() => signInWithEmailAndPassword(auth, email, password));
			}}
		>
			<div className="mb-4 grid gap-3">
				<input
					className={inputClass}
					placeholder="E-mail"
					aria-label="E-mail"
					type="email"
					autoComplete="email"
					required
					value={email}
					onChange={(e) => setEmail(e.target.value)}
				/>
				<input
					className={inputClass}
					placeholder="Heslo"
					aria-label="Heslo"
					type="password"
					autoComplete="current-password"
					required
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
			</div>
			{error ? <p className="mb-3 text-sm text-red-400">{error}</p> : null}
			{info ? <p className="mb-3 text-sm text-emerald-400">{info}</p> : null}
			<div className="flex flex-wrap items-center gap-4">
				<button
					type="submit"
					disabled={busy}
					className="rounded bg-white px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
				>
					Přihlásit se
				</button>
				<button
					type="button"
					disabled={busy}
					onClick={() =>
						run(
							() => sendPasswordResetEmail(auth, email),
							"Pokud účet existuje, poslali jsme na e-mail odkaz pro nové heslo."
						)
					}
					className="text-sm text-zinc-300 underline hover:text-white disabled:opacity-60"
				>
					Zapomenuté heslo
				</button>
			</div>
		</form>
	);
}
