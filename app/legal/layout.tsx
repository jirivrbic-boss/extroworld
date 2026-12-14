export default function LegalLayout({ children }: { children: React.ReactNode }) {
	return (
		<>
			<div className="mx-auto max-w-3xl px-4 pt-10">
				<p className="rounded-lg border border-white/10 bg-zinc-900 p-4 text-sm text-zinc-200">
					Prodej jsme ukončili a nové objednávky nepřijímáme. Podmínky níže platí pro objednávky, které
					vznikly před ukončením prodeje.
				</p>
			</div>
			<div className="leading-relaxed text-zinc-300 [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-white [&_h3]:mt-5 [&_h3]:mb-1 [&_h3]:font-semibold [&_h3]:text-white [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-6">
				{children}
			</div>
		</>
	);
}
