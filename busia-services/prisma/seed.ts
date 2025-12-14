import { PrismaClient, Role, BookingStatus, ListingRequestStatus } from "@/app/generated/prisma";

const prisma = new PrismaClient();

// Locality data
const SUBCOUNTIES = [
	"Bunyala",
	"Butula",
	"Funyula",
	"Matayos",
	"Nambale",
	"Teso North",
	"Teso South",
];

const WARDS: Record<string, string[]> = {
	Bunyala: ["Budalangi", "Bunyala Central", "Bunyala North"],
	Butula: ["Marachi West", "Marachi East", "Marachi Central"],
	Funyula: ["Bwiri", "Namboboto-Nambuku", "Ageng'a Nanguba"],
	Matayos: ["Burumba", "Mayenje", "Matayos South"],
	Nambale: ["Bukhayo North/Waltsi", "Nambale Township", "Bukhayo East"],
	"Teso North": ["Angurai South", "Angurai North", "Malaba Central"],
	"Teso South": ["Amukura West", "Amukura East", "Chakol South"],
};

const CATEGORIES = [
	"Masonry",
	"Carpentry",
	"Landscaping",
	"Electrical",
	"Plumbing",
	"Roofing",
	"Painting",
	"Tents and Canopies",
	"Catering",
	"Welding",
	"Cleaning",
	"Gardening",
	"Tailoring",
	"Transport (Pickup/Boda)",
	"ICT Repairs",
];

const SKILLS = [
	"Bricklaying",
	"Tile fitting",
	"Timber framing",
	"Soldering",
	"Pipe fitting",
	"Roof installation",
	"Color mixing",
	"Tent setup",
	"Buffet service",
	"Metal fabrication",
	"Deep cleaning",
	"Pruning",
	"Dressmaking",
	"Cargo delivery",
	"Phone repair",
];

const KENYAN_FIRST = [
	"Achieng",
	"Wanjiru",
	"Atieno",
	"Odhiambo",
	"Wambua",
	"Mutua",
	"Okoth",
	"Cherono",
	"Chebet",
	"Mwende",
	"Otieno",
	"Barasa",
	"Kiplagat",
	"Naliaka",
	"Nekesa",
];

const KENYAN_LAST = [
	"Ouma",
	"Omondi",
	"Mwangi",
	"Mutiso",
	"Barasa",
	"Were",
	"Khaemba",
	"Wekesa",
	"Chepkorir",
	"Kamau",
	"Okello",
	"Kakai",
	"Simiyu",
	"Nasimiyu",
	"Awuor",
];

function randomInt(min: number, max: number) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]) {
	return arr[Math.floor(Math.random() * arr.length)];
}

function providerPhone() {
	return `07${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}`;
}

async function main() {
	console.log("Seeding Busia Services...");

	// Admin user
	await prisma.user.upsert({
		where: { email: "admin@busia.local" },
		update: {},
		create: {
			name: "Admin",
			email: "admin@busia.local",
			phone: "0712345678",
			role: Role.ADMIN,
		},
	});

	// Regular users
	for (let i = 0; i < 5; i++) {
		await prisma.user.create({
			data: {
				name: `${pick(KENYAN_FIRST)} ${pick(KENYAN_LAST)}`,
				email: `user${i + 1}@busia.local`,
				phone: providerPhone(),
				role: Role.USER,
			},
		});
	}

	// Providers
	const providers = [] as { userId: string; id: string }[];
	for (let i = 0; i < 20; i++) {
		const user = await prisma.user.create({
			data: {
				name: `${pick(KENYAN_FIRST)} ${pick(KENYAN_LAST)}`,
				email: `provider${i + 1}@busia.local`,
				phone: providerPhone(),
				role: Role.PROVIDER,
			},
		});
		const sub = pick(SUBCOUNTIES);
		const ward = pick(WARDS[sub]);
		const verified = Math.random() < 0.6;
		const canList = verified && Math.random() < 0.8;
		const profile = await prisma.providerProfile.create({
			data: {
				userId: user.id,
				businessName: `${pick(["Busia", "Border", "Victoria", "Sifa", "Umoja"]) } ${pick(["Builders","Services","Works","Experts","Pros"])}`,
				bio: "Skilled local provider serving Busia County.",
				categories: pick(CATEGORIES),
				skills: pick(SKILLS),
				subCounty: sub,
				ward: ward,
				locationLat: -0.44 + Math.random() * 0.4,
				locationLng: 34.0 + Math.random() * 0.4,
				yearsExperience: randomInt(1, 15),
				avgRating: Math.round((Math.random() * 2 + 3) * 10) / 10,
				verified,
				canList,
				whatsapp: providerPhone(),
				phone2: Math.random() < 0.3 ? providerPhone() : null,
				facebook: Math.random() < 0.3 ? "https://facebook.com/busia.services" : null,
				website: Math.random() < 0.2 ? "https://example.com" : null,
			},
		});
		providers.push({ userId: user.id, id: profile.id });
	}

	// Services
	const stockImages = [
		"https://images.pexels.com/photos/5997998/pexels-photo-5997998.jpeg",
		"https://images.pexels.com/photos/5854192/pexels-photo-5854192.jpeg",
		"https://images.pexels.com/photos/8486930/pexels-photo-8486930.jpeg",
		"https://images.pexels.com/photos/6964101/pexels-photo-6964101.jpeg",
		"https://images.pexels.com/photos/9553902/pexels-photo-9553902.jpeg",
		"https://images.pexels.com/photos/8251020/pexels-photo-8251020.jpeg",
		"https://images.pexels.com/photos/4684388/pexels-photo-4684388.jpeg",
		"https://images.pexels.com/photos/5325649/pexels-photo-5325649.jpeg",
		"https://images.pexels.com/photos/4588056/pexels-photo-4588056.jpeg",
		"https://images.pexels.com/photos/7438083/pexels-photo-7438083.jpeg",
	];
	const serviceIds: string[] = [];
	for (let i = 0; i < 40; i++) {
		const provider = pick(providers);
		const photos = pick(stockImages);
		const service = await prisma.service.create({
			data: {
				providerId: provider.id,
				title: `${pick(CATEGORIES)} service`,
				description: "Quality service by experienced professional.",
				priceFrom: randomInt(500, 5000),
				unit: pick(["per day", "per job"]),
				photos,
				availableDays: "Mon,Tue,Wed,Thu,Fri",
				serviceAreaRadiusKm: randomInt(3, 20),
				isActive: true,
			},
		});
		serviceIds.push(service.id);
	}

	// Bookings
	const users = await prisma.user.findMany({ where: { role: Role.USER } });
	for (let i = 0; i < 30; i++) {
		const user = pick(users);
		const service = await prisma.service.findUnique({ where: { id: pick(serviceIds) } });
		if (!service) continue;
		const status = pick([
			BookingStatus.PENDING,
			BookingStatus.CONFIRMED,
			BookingStatus.DONE,
			BookingStatus.CANCELLED,
		]);
		const booking = await prisma.booking.create({
			data: {
				userId: user.id,
				providerId: service.providerId,
				serviceId: service.id,
				status,
				dateRequested: new Date(Date.now() - randomInt(1, 60) * 86400000),
				dateScheduled: Math.random() < 0.6 ? new Date(Date.now() + randomInt(1, 30) * 86400000) : null,
				notes: Math.random() < 0.3 ? "Please come in the morning." : null,
			},
		});
		if (status === BookingStatus.DONE) {
			await prisma.review.create({
				data: {
					bookingId: booking.id,
					rating: randomInt(3, 5),
					comment: pick([
						"Great job!",
						"Professional and timely.",
						"Would hire again.",
						"Satisfactory work.",
					]),
				},
			});
		}
	}

	// Listing Requests
	for (let i = 0; i < 10; i++) {
		await prisma.listingRequest.create({
			data: {
				userId: pick(users).id,
				name: `${pick(KENYAN_FIRST)} ${pick(KENYAN_LAST)}`,
				phone: providerPhone(),
				category: pick(CATEGORIES),
				subCounty: pick(SUBCOUNTIES),
				ward: pick(WARDS[pick(SUBCOUNTIES)]),
				notes: Math.random() < 0.5 ? "Ready to onboard as provider." : null,
				status: ListingRequestStatus.NEW,
			},
		});
	}

	console.log("Seed complete.");
}

main()
	.catch((e) => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
