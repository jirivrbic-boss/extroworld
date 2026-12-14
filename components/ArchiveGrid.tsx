import Image from "next/image";
import Link from "next/link";
import { ARCHIVE } from "@/lib/archive";

export default function ArchiveGrid() {
	return (
		<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{ARCHIVE.map((piece) => (
				<Link key={piece.slug} href={`/archiv/${piece.slug}`} className="group block">
					<div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-zinc-900">
						<Image
							src={piece.photos[0].src}
							alt={piece.name}
							fill
							sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
							className="object-cover transition duration-500 group-hover:scale-105"
						/>
					</div>
					<h3 className="mt-3 text-base font-semibold text-white group-hover:text-red-500">{piece.name}</h3>
				</Link>
			))}
		</div>
	);
}
