import { closeDB, connectDB } from "./db.js";
import { importBrands } from "./task1-import.js";
import { transformBrands } from "./task1-transform.js";
import { seedBrands } from "./task2-seed.js";
import { exportBrands } from "./task3-export.js";

async function main() {
	await connectDB();
	await importBrands();
	await transformBrands();
	await seedBrands();
	await exportBrands();
}

main()
	.catch((error) => {
		console.error(error);
		process.exitCode = 1;
	})
	.finally(closeDB);
