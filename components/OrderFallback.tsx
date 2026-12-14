import Link from "next/link";

export default function OrderFallback({ status }: { status: "loading" | "signed-out" | "not-found" }) {
	return (
		<div className="mx-auto max-w-3xl px-4 py-10 text-zinc-400">
			{status === "loading" ? (
				"Načítám…"
			) : status === "signed-out" ? (
				<>
					Objednávku uvidíš po přihlášení.{" "}
					<Link href="/account" className="text-white underline">
						Přejít na účet
					</Link>
				</>
			) : (
				"Objednávka nebyla nalezena, nebo patří k jinému účtu."
			)}
		</div>
	);
}
