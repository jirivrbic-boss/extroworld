"use client";

import Link from "next/link";
import { useRef } from "react";
import BubbleMenu, { type BubbleItem } from "@/components/BubbleMenu";

const hoverStyles = { bgColor: "#111111", textColor: "#ffffff" };

const MENU_ITEMS: BubbleItem[] = [
	{ label: "archiv", href: "/archiv", rotation: -8, hoverStyles },
	{ label: "o nás", href: "/about", rotation: 8, hoverStyles },
	{ label: "komunita", href: "/komunita", rotation: 8, hoverStyles },
	{ label: "kontakt", href: "/contact", rotation: 8, hoverStyles },
	{ label: "účet", href: "/account", rotation: -8, hoverStyles }
];

export default function Navbar() {
	const bubbleToggleRef = useRef<(() => void) | null>(null);
	return (
		<header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black print:hidden">
			<div className="mx-auto grid max-w-7xl grid-cols-3 items-center px-4 py-3">
				<div>
					<button
						onClick={() => bubbleToggleRef.current?.()}
						className="rounded border border-white/15 px-3 py-1 text-sm text-white hover:bg-white/10"
					>
						Menu
					</button>
				</div>
				<div className="flex items-center justify-center">
					<Link href="/" className="block">
						{/* eslint-disable-next-line @next/next/no-img-element -- animovaný GIF */}
						<img src="/media/logo extroworld 3d.gif" alt="EXTROWORLD" className="h-10 w-auto" />
					</Link>
				</div>
				<div className="flex items-center justify-end gap-4">
					<Link href="/archiv" className="hidden text-sm text-zinc-200 hover:text-white md:inline">
						Archiv
					</Link>
					<Link href="/account" className="text-sm text-zinc-200 hover:text-white">
						Účet
					</Link>
				</div>
			</div>
			{/* Bubble menu overlay (ovládané tlačítkem Menu) */}
			<BubbleMenu
				hideHeader
				externalToggleRef={bubbleToggleRef}
				items={MENU_ITEMS}
				menuBg="#000000"
				menuContentColor="#ffffff"
				useFixedPosition={false}
				animationEase="back.out(1.5)"
				animationDuration={0.5}
				staggerDelay={0.12}
			/>
		</header>
	);
}
