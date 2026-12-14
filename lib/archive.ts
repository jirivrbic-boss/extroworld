export type ArchivePhoto = { src: string; width: number; height: number };

export type ArchivePiece = {
	slug: string;
	name: string;
	description: string;
	photos: ArchivePhoto[];
};

const photo = (folder: string, file: string, width: number, height: number): ArchivePhoto => ({
	src: encodeURI(`/media/${folder}/${file}`),
	width,
	height
});
const portrait = (folder: string, file: string) => photo(folder, file, 1707, 2560);
const landscape = (folder: string, file: string) => photo(folder, file, 2560, 1707);

// První fotka je titulní (používá se v přehledu archivu).
export const ARCHIVE: ArchivePiece[] = [
	{
		slug: "mikina-spajkk",
		name: "Full Zip Mikina ExtroWorld X Spajkk",
		description:
			"Černá unisex mikina z French Terry bavlny v oversized střihu. Puff print se srdcem a hvězdami, červený polibek na kapuci. Limitovaná kolaborace se streamerem Spajkkem.",
		photos: [
			portrait("spajkk hoodie", "img_4814-scaled.jpeg"),
			portrait("spajkk hoodie", "img_4811-scaled.jpeg"),
			portrait("spajkk hoodie", "img_4812-scaled.jpeg"),
			portrait("spajkk hoodie", "img_4842-scaled.jpeg"),
			landscape("spajkk hoodie", "img_4850-scaled.jpeg"),
			landscape("spajkk hoodie", "img_4918-scaled.jpeg"),
			landscape("spajkk hoodie", "Spajk Hoodie1.jpeg"),
			landscape("spajkk hoodie", "img_5101-scaled.jpeg"),
			landscape("spajkk hoodie", "img_5099-scaled.jpeg"),
			landscape("spajkk hoodie", "Spajk Hoodie2.jpeg")
		]
	},
	{
		slug: "ksiltovka-spajkk",
		name: "Kšiltovka ExtroWorld X Spajkk",
		description:
			"Černá trucker kšiltovka se semišovým efektem a síťkou vzadu. Výšivka ExtroWorld, červený polibek, bílé hvězdy a logo Spajkk.",
		photos: [
			landscape("spajkk hat", "img_5079-scaled.jpeg"),
			landscape("spajkk hat", "img_5053-scaled.jpeg"),
			portrait("spajkk hat", "img_4778-scaled.jpeg"),
			landscape("spajkk hat", "IMG_4916-scaled.jpeg"),
			landscape("spajkk hat", "img_5085-scaled.jpeg"),
			landscape("spajkk hat", "img_5082-scaled.jpeg"),
			landscape("spajkk hat", "img_5088-scaled.jpeg"),
			landscape("spajkk hat", "img_5089-scaled.jpeg"),
			landscape("spajkk hat", "img_5092-scaled.jpeg"),
			landscape("spajkk hat", "img_4944-scaled.jpeg")
		]
	},
	{
		slug: "dream-hoodie",
		name: "Dream Hoodie",
		description: "Šedá mikina s kapucí a velkým potiskem Extroworld na hrudi.",
		photos: [
			portrait("dream hoodie", "IMG_7646-scaled.jpg"),
			portrait("dream hoodie", "IMG_7616-scaled.jpg"),
			portrait("dream hoodie", "IMG_7369-scaled.jpg"),
			portrait("dream hoodie", "IMG_6927-scaled.jpg")
		]
	},
	{
		slug: "triko-a-sortky",
		name: "Triko a šortky",
		description: "Černý set s nápisem „Dare to dream in Extroworld“ na zádech trika.",
		photos: [
			portrait("triko a shorts set", "img_6748_original-scaled.jpeg"),
			portrait("triko a shorts set", "img_7708_original-scaled.jpeg"),
			portrait("triko a shorts set", "img_6836_original-scaled.jpeg"),
			portrait("triko a shorts set", "img_7257_original-scaled.jpeg"),
			portrait("triko a shorts set", "img_7800_original-scaled.jpeg")
		]
	},
	{
		slug: "ripped-hoodie",
		name: "Ripped Hoodie",
		description: "Tmavá mikina na zip s velkým nápisem Extroworld přes celé tělo.",
		photos: [
			landscape("ripped hoodie", "ripped hoodie.jpeg"),
			photo("ripped hoodie", "ripped hoodie1.jpeg", 1920, 2560),
			photo("ripped hoodie", "ripped hoodie2.jpeg", 1920, 2560)
		]
	},
	{
		slug: "extroworld-original",
		name: "Extroworld Original",
		description: "Černá mikina na zip s kapucí.",
		photos: [
			photo("extroworld original", "img_4757-scaled.jpeg", 1920, 2560),
			photo("extroworld original", "img_4814.jpeg", 1170, 2532)
		]
	}
];
