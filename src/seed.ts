import { faker } from "@faker-js/faker";

faker.seed(10);

export const seed = [
	{
		case: "minimum year",
		brandName: faker.company.name(),
		yearFounded: 1600,
		headquarters: faker.location.city(),
		numberOfLocations: 5,
	},
	{
		case: "current year",
		brandName: faker.company.name(),
		yearFounded: new Date().getFullYear(),
		headquarters: faker.location.city(),
		numberOfLocations: 2,
	},
	{
		case: "single location",
		brandName: faker.company.name(),
		yearFounded: 2001,
		headquarters: faker.location.city(),
		numberOfLocations: 1,
	},
	{
		case: "large chain",
		brandName: faker.company.name(),
		yearFounded: 1950,
		headquarters: faker.location.city(),
		numberOfLocations: 12000,
	},
	{
		case: "old brand",
		brandName: faker.company.name(),
		yearFounded: 1700,
		headquarters: faker.location.city(),
		numberOfLocations: 80,
	},
	{
		case: "new brand",
		brandName: faker.company.name(),
		yearFounded: 2022,
		headquarters: faker.location.city(),
		numberOfLocations: 9,
	},
	{
		case: "many words name",
		brandName: `${faker.company.name()} ${faker.commerce.product()}`,
		yearFounded: 1999,
		headquarters: faker.location.city(),
		numberOfLocations: 33,
	},
	{
		case: "many words city",
		brandName: faker.company.name(),
		yearFounded: 1988,
		headquarters: `${faker.location.city()} ${faker.location.city()}`,
		numberOfLocations: 44,
	},
	{
		case: "medium brand",
		brandName: faker.company.name(),
		yearFounded: 1975,
		headquarters: faker.location.city(),
		numberOfLocations: 250,
	},
	{
		case: "small brand",
		brandName: faker.company.name(),
		yearFounded: 2015,
		headquarters: faker.location.city(),
		numberOfLocations: 3,
	},
];
