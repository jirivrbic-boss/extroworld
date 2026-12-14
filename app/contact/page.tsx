'use client';
import Dock from "@/components/Dock";
import { type FormEvent, useState } from "react";

const EMAIL = "store@extroworld.com";

function openEmail(e: FormEvent<HTMLFormElement>) {
	e.preventDefault();
	const data = new FormData(e.currentTarget);
	const subject = encodeURIComponent(`Zpráva z webu: ${data.get("name")}`);
	const body = encodeURIComponent(String(data.get("message")));
	window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
}

export default function ContactPage() {
	const [tab, setTab] = useState<"phone" | "email" | "form">("phone");
	const items = [
		{ icon: <span>📞</span>, label: "Telefon", onClick: () => setTab("phone") },
		{ icon: <span>✉️</span>, label: "E-mail", onClick: () => setTab("email") },
		{ icon: <span>📝</span>, label: "Formulář", onClick: () => setTab("form") }
	];

	return (
		<div className="relative mx-auto max-w-5xl px-4 py-10">
			<h1 className="mb-6 text-2xl font-semibold text-white">Kontakt</h1>
			{/* Vždy zobraz pouze jedno pole podle výběru v docku */}
			<div className="mb-8 min-h-[360px]">
				{tab === "phone" && (
					<div className="rounded-lg border border-white/30 bg-zinc-900 p-6">
						<p className="mb-2 text-sm text-zinc-400">Telefon</p>
						<a href="tel:+420606020284" className="text-3xl font-semibold text-white hover:underline">+420 606 020 284</a>
					</div>
				)}
				{tab === "email" && (
					<div className="rounded-lg border border-white/30 bg-zinc-900 p-6">
						<p className="mb-2 text-sm text-zinc-400">E‑mail</p>
						<p className="text-2xl font-semibold text-white">STORE@EXTROWORLD.COM</p>
						<a className="mt-3 inline-block rounded border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/10" href={`mailto:${EMAIL}`}>
							Napsat e‑mail
						</a>
					</div>
				)}
				{tab === "form" && (
					<div className="rounded-lg border border-white/30 bg-zinc-900 p-6">
						<p className="mb-3 text-sm text-zinc-400">Kontaktní formulář</p>
						<form className="grid gap-2" onSubmit={openEmail}>
							<input name="name" required aria-label="Tvé jméno" className="rounded border border-white/15 bg-black px-3 py-2 text-sm text-white placeholder:text-zinc-500" placeholder="Tvé jméno" />
							<textarea name="message" required aria-label="Zpráva" className="min-h-[120px] rounded border border-white/15 bg-black px-3 py-2 text-sm text-white placeholder:text-zinc-500" placeholder="Zpráva" />
							<button className="mt-2 rounded bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-zinc-200">Otevřít v e‑mailu</button>
							<p className="text-xs text-zinc-400">Zpráva se připraví ve tvém e‑mailu, odešleš ji odtamtud.</p>
						</form>
					</div>
				)}
			</div>
			{/* Dock uprostřed – přepíná kolonky */}
			<div className="mt-4 flex justify-center">
				<Dock items={items} panelHeight={68} baseItemSize={50} magnification={70} useFixedPosition={false} />
			</div>
		</div>
	);
}


