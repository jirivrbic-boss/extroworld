"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import LoginForm from "@/components/LoginForm";
import { auth, db } from "@/lib/firebase";

type State = { status: "loading" | "signed-out" | "admin" } | { status: "denied"; uid: string };

const LINKS = [
	{ href: "/admin", label: "Přehled" },
	{ href: "/admin/orders", label: "Objednávky" },
	{ href: "/admin/invoices", label: "Faktury" },
	{ href: "/admin/users", label: "Uživatelé" },
	{ href: "/admin/newsletter", label: "Newsletter" }
];

const buttonClass = "rounded border border-white/15 px-3 py-1 text-sm text-white hover:bg-white/10";

// Jen rozhoduje, co se zobrazí. Data chrání pravidla v firestore.rules.
export default function AdminGate({ children }: { children: ReactNode }) {
	const [state, setState] = useState<State>({ status: "loading" });

	useEffect(
		() =>
			onAuthStateChanged(auth, async (user) => {
				if (!user || user.isAnonymous) {
					setState({ status: "signed-out" });
					return;
				}
				try {
					const snap = await getDoc(doc(db, "admins", user.uid));
					setState(snap.exists() ? { status: "admin" } : { status: "denied", uid: user.uid });
				} catch {
					setState({ status: "denied", uid: user.uid });
				}
			}),
		[]
	);

	if (state.status === "loading") return <p className="text-sm text-zinc-400">Načítám…</p>;

	if (state.status === "signed-out") {
		return (
			<div className="mx-auto max-w-sm py-6">
				<h1 className="mb-4 text-2xl font-semibold text-white">Admin přihlášení</h1>
				<LoginForm />
			</div>
		);
	}

	if (state.status === "denied") {
		return (
			<div className="mx-auto max-w-xl rounded-lg border border-white/10 bg-zinc-900 p-6 text-sm text-zinc-300">
				<h1 className="mb-2 text-lg font-semibold text-white">Tenhle účet nemá přístup do administrace</h1>
				<p>
					Ve Firebase konzoli vytvoř v kolekci <code>admins</code> dokument s tímto ID a nahraj pravidla
					ze souboru <code>firestore.rules</code>:
				</p>
				<p className="my-3 break-all rounded bg-black p-3 font-mono text-white">{state.uid}</p>
				<button onClick={() => signOut(auth)} className={buttonClass}>
					Odhlásit
				</button>
			</div>
		);
	}

	return (
		<>
			<nav className="mb-6 flex flex-wrap items-center gap-3">
				{LINKS.map((l) => (
					<Link key={l.href} href={l.href} className={buttonClass}>
						{l.label}
					</Link>
				))}
				<button onClick={() => signOut(auth)} className="ml-auto text-sm text-zinc-400 hover:text-white">
					Odhlásit
				</button>
			</nav>
			{children}
		</>
	);
}
