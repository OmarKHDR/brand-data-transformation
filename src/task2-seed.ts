import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import * as xlsx from "xlsx";
import { closeDB, connectDB } from "./db.js";
import { Brand } from "./models/brand-schema.js";
import { seed } from "./seed.js";

const seedCasesPath = "../exports/seed-cases.xlsx";
const seedCasesDir = "../exports";

function writeSeedCases(seedBrands: typeof seed) {
	const sheet = xlsx.utils.json_to_sheet(
		seedBrands.map((brand) => ({
			case: brand.case,
			whatIsDifferent: `${brand.brandName} - year ${brand.yearFounded}, locations ${brand.numberOfLocations}`,
		})),
	);
	const book = xlsx.utils.book_new();

	xlsx.utils.book_append_sheet(book, sheet, "Seed Cases");
	xlsx.writeFile(book, seedCasesPath);
}

export async function seedBrands() {
	const seedBrands = seed;
	const brandNames = seedBrands.map((brand) => brand.brandName);

	await mkdir(seedCasesDir, { recursive: true });
	await Brand.deleteMany({ brandName: { $in: brandNames } });
	await Brand.insertMany(
		seedBrands.map(({ case: _case, ...brand }) => brand),
		{ ordered: true },
	);
	writeSeedCases(seedBrands);

	console.log(`[TASK 2] seeded ${seedBrands.length} brands`);
	console.log("[TASK 2] wrote exports/seed-cases.xlsx");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	await connectDB();
	await seedBrands();
	await closeDB();
}
