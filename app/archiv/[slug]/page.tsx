import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARCHIVE } from "@/lib/archive";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return ARCHIVE.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const piece = ARCHIVE.find((p) => p.slug === slug);
	return piece ? { title: `${piece.name} — EXTROWORLD`, description: piece.description } : {};
}

export default async function ArchivePiecePage({ params }: Props) {
	const { slug } = await params;
	const piece = ARCHIVE.find((p) => p.slug === slug);
	if (!piece) notFound();

	return (
		<div className="mx-auto max-w-7xl px-4 py-10">
			<Link href="/archiv" className="text-sm text-zinc-400 hover:text-white">
				← Zpět do archivu
			</Link>
			<h1 className="mt-4 text-3xl font-bold text-white">{piece.name}</h1>
			<p className="mt-3 max-w-2xl text-zinc-300">{piece.description}</p>
			<p className="mt-3 text-sm text-zinc-500">Tenhle kousek už neprodáváme.</p>
			<div className="mt-8 columns-1 gap-4 sm:columns-2">
				{piece.photos.map((p, i) => (
					<Image
						key={p.src}
						src={p.src}
						alt={`${piece.name}, fotka ${i + 1}`}
						width={p.width}
						height={p.height}
						sizes="(min-width: 1280px) 620px, (min-width: 640px) 50vw, 100vw"
						loading={i === 0 ? "eager" : "lazy"}
						className="mb-4 h-auto w-full break-inside-avoid rounded-lg"
					/>
				))}
			</div>
		</div>
	);
}
