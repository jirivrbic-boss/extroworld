import type { Timestamp } from "firebase/firestore";

export type Order = {
	id: string;
	userId?: string;
	items?: { name: string; size?: string; quantity: number; price: number }[];
	priceTotal: number;
	discountPercent?: number;
	status: string;
	invoiceNumber?: string;
	customerName?: string;
	customer?: { firstName?: string; lastName?: string; email?: string; phone?: string };
	billingAddress?: { street?: string; city?: string; zip?: string; country?: string };
	shipping?: {
		method?: string;
		packeta?: { name?: string; street?: string; city?: string; zip?: string } | null;
	};
	createdAt?: Timestamp;
	stripePaymentId?: string | null;
};

const STATUS_LABELS: Record<string, string> = {
	pending: "Čeká na platbu",
	paid: "Zaplaceno",
	shipped: "Odesláno"
};

export const statusLabel = (status: string) => STATUS_LABELS[status] ?? status;

// Odeslaná objednávka už byla zaplacená.
export const isPaid = (status: string) => status === "paid" || status === "shipped";

export const customerName = (o: Order) =>
	o.customerName || `${o.customer?.firstName ?? ""} ${o.customer?.lastName ?? ""}`.trim();
