import { fileURLToPath } from "node:url";
import { closeDB, connectDB } from "./db.js";
import { Brand } from "./models/brand-schema.js";

const MIN_YEAR = 1600;
const MIN_LOCATIONS = 1;

function stringOrNull(value: unknown) {
	if (typeof value !== "string") return null;
	const string = value.trim();
	return string || null;
}

function numberOrNull(value: unknown) {
	const number = typeof value === "string" ? Number(value.trim()) : Number(value);
	if (!Number.isInteger(number)) return null;
	return number;
}

function validYear(value: unknown) {
	const year = numberOrNull(value);
	if (!year) return null;
	if (year < MIN_YEAR || year > new Date().getFullYear()) return null;
	return year;
}

function validLocations(value: unknown) {
	const locations = numberOrNull(value);
	if (!locations || locations < MIN_LOCATIONS) return null;
	return locations;
}

function transformBrand(brand: Record<string, any>) {
	return {
		brandName: stringOrNull(brand.brandName) ?? stringOrNull(brand.brand?.name),
		yearFounded:
			validYear(brand.yearFounded) ??
			validYear(brand.yearCreated) ??
			validYear(brand.yearsFounded) ??
			MIN_YEAR,
		headquarters: stringOrNull(brand.headquarters) ?? stringOrNull(brand.hqAddress),
		numberOfLocations: validLocations(brand.numberOfLocations) ?? MIN_LOCATIONS,
	};
}

export async function transformBrands() {
	const brands = await Brand.collection.find({}).toArray();

	for (const brand of brands) {
		const fixedBrand = transformBrand(brand);
		const validatedBrand = new Brand({
			_id: brand._id,
			...fixedBrand,
		});

		await validatedBrand.validate();
		await Brand.replaceOne({ _id: brand._id }, validatedBrand.toObject(), { runValidators: true });
	}

	console.log(`[TASK 1] transformed ${brands.length} brands`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	await connectDB();
	await transformBrands();
	await closeDB();
}
