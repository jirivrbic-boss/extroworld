'use client';

import Link from "next/link";
import { useParams } from "next/navigation";
import OrderFallback from "@/components/OrderFallback";
import { isPaid, statusLabel } from "@/lib/orders";
import { useOrder } from "@/lib/useOrder";

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const state = useOrder(id);
  if (state.status !== "ready") return <OrderFallback status={state.status} />;
  const { order } = state;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-2 text-2xl font-semibold text-white">Objednávka #{order.id}</h1>
      <p className={`mb-6 text-sm ${isPaid(order.status) ? 'text-emerald-400' : 'text-amber-300'}`}>
        Stav: {statusLabel(order.status)}
      </p>

      <div className="mb-6 rounded border border-white/10 bg-zinc-900 p-4">
        <p className="mb-2 text-white">Položky</p>
        <ul className="space-y-2">
          {order.items?.map((i, idx) => (
            <li key={idx} className="flex items-center justify-between text-sm text-zinc-300">
              <span>{i.name}{i.size ? ` (${i.size})` : ''} × {i.quantity}</span>
              <span>{i.price * i.quantity} Kč</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2">
          <span className="text-sm text-zinc-400">Celkem</span>
          <span className="text-white font-semibold">{order.priceTotal} Kč</span>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded border border-white/10 bg-zinc-900 p-4">
          <p className="mb-2 text-white">Zákazník</p>
          <p className="text-sm text-zinc-300">{order.customer?.firstName} {order.customer?.lastName}</p>
          <p className="text-sm text-zinc-300">{order.customer?.email}</p>
          <p className="text-sm text-zinc-300">{order.customer?.phone}</p>
        </div>
        <div className="rounded border border-white/10 bg-zinc-900 p-4">
          <p className="mb-2 text-white">Doprava</p>
          {order.shipping?.method === 'zasilkovna' ? (
            <p className="text-sm text-zinc-300">Zásilkovna — {order.shipping?.packeta?.name} {order.shipping?.packeta?.street ? `, ${order.shipping?.packeta?.street}` : ''} {order.shipping?.packeta?.city ? `, ${order.shipping?.packeta?.city}` : ''} {order.shipping?.packeta?.zip}</p>
          ) : (
            <p className="text-sm text-zinc-300">Doručení na adresu</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <Link
          href={`/order/${order.id}/invoice`}
          target="_blank"
          className="w-full rounded border border-white/15 px-3 py-2 text-center text-sm text-white hover:bg-white/10 sm:w-auto"
        >
          Zobrazit fakturu
        </Link>
        <Link
          href={`/order/${order.id}/invoice?print=1`}
          target="_blank"
          className="w-full rounded border border-white/15 px-3 py-2 text-center text-sm text-white hover:bg-white/10 sm:w-auto"
        >
          Stáhnout fakturu
        </Link>
        <Link href="/account" className="text-center text-sm text-zinc-300 underline hover:text-white sm:text-left">Zpět na účet</Link>
      </div>
    </div>
  );
}


