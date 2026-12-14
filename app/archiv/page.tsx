import type { Metadata } from "next";
import ArchiveGrid from "@/components/ArchiveGrid";

export const metadata: Metadata = {
	title: "Archiv — EXTROWORLD",
	description: "Kousky, které Extroworld vydal. Prodej už skončil."
};

export default function ArchivePage() {
	return (
		<div className="mx-auto max-w-7xl px-4 py-10">
			<h1 className="mb-2 text-3xl font-bold text-white">Archiv</h1>
			<p className="mb-8 text-sm text-zinc-400">Všechno, co jsme vydali. Prodej už skončil.</p>
			<ArchiveGrid />
		</div>
	);
}
