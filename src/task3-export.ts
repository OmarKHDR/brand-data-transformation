import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { closeDB, connectDB } from "./db.js";
import { Brand } from "./models/brand-schema.js";

const exportPath = "../exports/brands.json";
const exportDir ="../exports";

export async function exportBrands() {
	await mkdir(exportDir, { recursive: true });

	const brands = await Brand.collection.find({}).sort({ _id: 1 }).toArray();
	await writeFile(exportPath, `${JSON.stringify(brands, null, 2)}\n`);

	console.log(`[TASK 3] exported ${brands.length} brands`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	await connectDB();
	await exportBrands();
	await closeDB();
}
