"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { collection, getDocs, query, where } from "firebase/firestore";
import LoginForm from "@/components/LoginForm";
import { auth, db } from "@/lib/firebase";
import { statusLabel, type Order } from "@/lib/orders";

async function loadOrders(user: User): Promise<Order[]> {
	const find = async (field: string, value: string) => {
		const snap = await getDocs(query(collection(db, "orders"), where(field, "==", value)));
		return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Order);
	};
	let orders = await find("userId", user.uid);
	// Starší objednávky bez userId se hledají podle ověřeného e-mailu.
	if (orders.length === 0 && user.email && user.emailVerified) {
		orders = await find("customer.email", user.email);
	}
	return orders.sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0));
}

export default function AccountPage() {
	const [user, setUser] = useState<User | null>(null);
	const [orders, setOrders] = useState<Order[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);

	useEffect(
		() =>
			onAuthStateChanged(auth, async (u) => {
				const current = u && !u.isAnonymous ? u : null;
				setUser(current);
				setOrders([]);
				setError(false);
				if (current) {
					setLoading(true);
					try {
						setOrders(await loadOrders(current));
					} catch {
						setError(true);
					}
				}
				setLoading(false);
			}),
		[]
	);

	return (
		<div className="mx-auto max-w-3xl px-4 py-10">
			<h1 className="mb-2 text-2xl font-semibold text-white">Můj účet</h1>
			<p className="mb-6 text-sm text-zinc-400">
				Prodej jsme ukončili. Tady najdeš svoje dřívější objednávky a faktury.
			</p>
			{loading ? (
				<div className="text-zinc-400">Načítám…</div>
			) : !user ? (
				<LoginForm />
			) : (
				<div className="space-y-8">
					<div className="rounded-lg border border-white/10 bg-zinc-900 p-6">
						<p className="mb-1 text-sm text-zinc-400">Přihlášen:</p>
						<p className="text-white">{user.email}</p>
						<button
							onClick={() => signOut(auth)}
							className="mt-4 rounded border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/10"
						>
							Odhlásit
						</button>
					</div>
					<div className="rounded-lg border border-white/10 bg-zinc-900 p-6">
						<p className="mb-4 text-white">Historie objednávek</p>
						{error ? (
							<p className="text-sm text-red-400">Objednávky se nepodařilo načíst. Zkus obnovit stránku.</p>
						) : orders.length === 0 ? (
							<p className="text-sm text-zinc-400">K tomuhle účtu nemáme žádné objednávky.</p>
						) : (
							<ul className="space-y-3">
								{orders.map((o) => (
									<li key={o.id} className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
										<Link href={`/order/${o.id}`} className="block min-w-0 hover:underline">
											<p className="truncate text-sm text-white">Objednávka #{o.id}</p>
											<p className="text-xs text-zinc-400">Stav: {statusLabel(o.status)}</p>
										</Link>
										<div className="shrink-0 text-sm text-white">{o.priceTotal} Kč</div>
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			)}
		</div>
	);
}
