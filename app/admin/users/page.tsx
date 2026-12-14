"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

type User = {
	id: string;
	email?: string;
};

export default function AdminUsersPage() {
	const [list, setList] = useState<User[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);

	useEffect(() => {
		const load = async () => {
			try {
				const snap = await getDocs(query(collection(db, "users"), orderBy("createdAt", "desc")));
				setList(snap.docs.map((d) => ({ id: d.id, email: d.data().email })));
			} catch {
				setError(true);
			} finally {
				setLoading(false);
			}
		};
		void load();
	}, []);

	return (
		<div>
			<h1 className="mb-4 text-xl font-semibold text-white">Uživatelé</h1>
			<div className="rounded border border-white/10 bg-zinc-900 p-4 overflow-x-auto">
				{loading ? (
					<p className="text-sm text-zinc-400">Načítám…</p>
				) : error ? (
					<p className="text-sm text-red-400">Uživatele se nepodařilo načíst.</p>
				) : list.length === 0 ? (
					<p className="text-sm text-zinc-400">Žádní uživatelé.</p>
				) : (
					<table className="w-full text-left text-sm text-zinc-300">
						<thead className="text-zinc-400">
							<tr>
								<th className="py-2">UID</th>
								<th className="py-2">E-mail</th>
							</tr>
						</thead>
						<tbody>
							{list.map((u) => (
								<tr key={u.id} className="border-t border-white/10">
									<td className="py-2">{u.id}</td>
									<td className="py-2">{u.email || "—"}</td>
								</tr>
							))}
						</tbody>
					</table>
				)}
			</div>
		</div>
	);
}


