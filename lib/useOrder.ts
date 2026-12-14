"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import type { Order } from "@/lib/orders";

type State =
	| { status: "loading" | "signed-out" | "not-found" }
	| { status: "ready"; order: Order };

/** Načte objednávku až po obnovení přihlášení, jinak by ji pravidla databáze odmítla. */
export function useOrder(id: string): State {
	const [state, setState] = useState<State>({ status: "loading" });

	useEffect(
		() =>
			onAuthStateChanged(auth, async (user) => {
				if (!user || user.isAnonymous) {
					setState({ status: "signed-out" });
					return;
				}
				try {
					const snap = await getDoc(doc(db, "orders", id));
					setState(
						snap.exists()
							? { status: "ready", order: { id: snap.id, ...snap.data() } as Order }
							: { status: "not-found" }
					);
				} catch {
					// Cizí nebo neexistující objednávka: pravidla databáze čtení odmítnou.
					setState({ status: "not-found" });
				}
			}),
		[id]
	);

	return state;
}
