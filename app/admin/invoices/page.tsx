'use client';

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { customerName, isPaid, type Order } from "@/lib/orders";

export default function AdminInvoicesPage() {
  const [list, setList] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [qText, setQText] = useState("");

  const load = async () => {
    try {
      const snap = await getDocs(query(collection(db, "orders"), orderBy("createdAt", "desc")));
      const orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Order);
      // Zobraz faktury, pokud je zaplaceno NEBO je 100% sleva NEBO máme vygenerované číslo faktury
      setList(orders.filter((o) => isPaid(o.status) || Number(o.discountPercent) === 100 || Boolean(o.invoiceNumber)));
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void (async () => load())();
  }, []);

  const filtered = useMemo(() => {
    const t = qText.trim().toLowerCase();
    if (!t) return list;
    return list.filter((i) => {
      const num = (i.invoiceNumber || i.id || "").toLowerCase();
      const name = customerName(i).toLowerCase();
      return num.includes(t) || name.includes(t);
    });
  }, [list, qText]);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-white">Faktury</h1>
      <div className="mb-4 flex items-center gap-3">
        <input
          value={qText}
          onChange={(e) => setQText(e.target.value)}
          placeholder="Hledat podle čísla faktury nebo jména"
          className="w-full max-w-sm rounded border border-white/15 bg-black px-3 py-2 text-sm text-white placeholder:text-zinc-500"
        />
        <button onClick={load} className="rounded border border-white/15 px-3 py-2 text-sm text-white hover:bg-white/10">
          Obnovit
        </button>
      </div>
      <div className="rounded border border-white/10 bg-zinc-900 p-4 overflow-x-auto">
        {loading ? (
          <p className="text-sm text-zinc-400">Načítám…</p>
        ) : error ? (
          <p className="text-sm text-red-400">Faktury se nepodařilo načíst.</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-zinc-400">Žádné faktury.</p>
        ) : (
          <table className="w-full text-left text-sm text-zinc-300">
            <thead className="text-zinc-400">
              <tr>
                <th className="py-2">Číslo faktury</th>
                <th className="py-2">Zákazník</th>
                <th className="py-2">Celkem</th>
                <th className="py-2">Datum</th>
                <th className="py-2">Akce</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-t border-white/10">
                  <td className="py-2">{o.invoiceNumber || o.id}</td>
                  <td className="py-2">{customerName(o) || "—"}</td>
                  <td className="py-2">{o.priceTotal} Kč</td>
                  <td className="py-2">
                    {o.createdAt?.toDate ? o.createdAt.toDate().toLocaleString("cs-CZ") : "—"}
                  </td>
                  <td className="py-2">
                    <Link
                      href={`/order/${o.id}/invoice`}
                      className="rounded border border-white/15 px-2 py-1 text-xs text-white hover:bg-white/10"
                    >
                      Zobrazit / stáhnout
                    </Link>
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


