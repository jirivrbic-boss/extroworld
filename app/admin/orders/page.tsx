"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, doc, getDocs, orderBy, query, updateDoc } from "firebase/firestore";
import Link from "next/link";
import { customerName, statusLabel, type Order } from "@/lib/orders";

export default function AdminOrdersPage() {
	const [list, setList] = useState<Order[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const load = async () => {
		try {
			const qOrders = query(collection(db, "orders"), orderBy("createdAt", "desc"));
			const snap = await getDocs(qOrders);
			setList(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Order));
			setError(null);
		} catch {
			setError("Objednávky se nepodařilo načíst.");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		void (async () => load())();
	}, []);

	const setStatus = async (id: string, status: string) => {
		try {
			await updateDoc(doc(db, "orders", id), { status });
		} catch {
			setError("Stav se nepodařilo uložit.");
			return;
		}
		await load();
	};

	return (
		<div>
			<h1 className="mb-4 text-xl font-semibold text-white">Objednávky</h1>
			{error ? <p className="mb-3 text-sm text-red-400">{error}</p> : null}
			<div className="rounded border border-white/10 bg-zinc-900 p-4 overflow-x-auto">
				{loading ? (
					<p className="text-sm text-zinc-400">Načítám…</p>
				) : list.length === 0 ? (
					<p className="text-sm text-zinc-400">Žádné objednávky.</p>
				) : (
					<table className="w-full text-left text-sm text-zinc-300">
						<thead className="text-zinc-400">
							<tr>
								<th className="py-2">ID</th>
								<th className="py-2">Zákazník</th>
								<th className="py-2">Cena</th>
								<th className="py-2">Stav</th>
								<th className="py-2">Akce</th>
							</tr>
						</thead>
						<tbody>
							{list.map((o) => (
								<tr key={o.id} className="border-t border-white/10">
									<td className="py-2">{o.id}</td>
									<td className="py-2">{customerName(o) || o.customer?.email || "—"}</td>
									<td className="py-2">{o.priceTotal} Kč</td>
									<td className="py-2">{statusLabel(o.status)}</td>
									<td className="py-2">
										<div className="flex gap-2">
											<Link
												href={`/order/${o.id}/invoice`}
												target="_blank"
												className="rounded border border-white/15 px-2 py-1 text-xs text-white hover:bg-white/10"
											>
												Zobrazit fakturu
											</Link>
											<Link
												href={`/order/${o.id}/invoice?print=1`}
												target="_blank"
												className="rounded border border-white/15 px-2 py-1 text-xs text-white hover:bg-white/10"
											>
												Stáhnout fakturu
											</Link>
											<button onClick={() => setStatus(o.id, "paid")} className="rounded border border-white/15 px-2 py-1 text-xs text-white hover:bg-white/10">
												Označit jako zaplaceno
											</button>
											<button onClick={() => setStatus(o.id, "shipped")} className="rounded border border-white/15 px-2 py-1 text-xs text-white hover:bg-white/10">
												Odesláno
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				)}
			</div>
		</div>
	);
}


