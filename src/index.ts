import { closeDB, connectDB } from "./db.js";


async function main() {
	await connectDB();
}

main()
	.catch(error => {
		console.error(error);
		process.exitCode = 1;
	})
	.finally(closeDB);
