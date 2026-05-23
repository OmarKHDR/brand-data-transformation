import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { Types } from "mongoose";
import { closeDB, connectDB } from "./db.js";
import { Brand } from "./models/brand-schema.js";

const brandsPath = new URL("../data/brands.json", import.meta.url);

function fixId(brand: Record<string, any>) {
	return {
		...brand,
		_id: new Types.ObjectId(brand._id.$oid),
	};
}

export async function importBrands() {
	const file = await readFile(brandsPath, "utf8");
	const brands = JSON.parse(file).map(fixId);

	await Brand.collection.deleteMany({});
	await Brand.collection.bulkWrite(
		brands.map((brand: Record<string, any>) => ({
			replaceOne: {
				filter: { _id: brand._id },
				replacement: brand,
				upsert: true,
			},
		})),
	);

	console.log(`[TASK 1] imported ${brands.length} brands`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	await connectDB();
	await importBrands();
	await closeDB();
}
