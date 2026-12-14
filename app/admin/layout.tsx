import type { Metadata } from "next";
import AdminGate from "@/components/AdminGate";

export const metadata: Metadata = {
	title: "Admin — EXTROWORLD",
	robots: { index: false }
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="mx-auto max-w-7xl px-4 py-8">
			<AdminGate>{children}</AdminGate>
		</div>
	);
}
