import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const regions = [
  { country: 'Moldova', region: 'Chișinău' },
  { country: 'Moldova', region: 'Bălți' },
  { country: 'Moldova', region: 'Orhei' },
  { country: 'Moldova', region: 'Cahul' },
  { country: 'Moldova', region: 'Edineț' },
  { country: 'Moldova', region: 'Hîncești' },
  { country: 'Moldova', region: 'Soroca' },
  { country: 'Moldova', region: 'Ungheni' },
];

const categories = [
  { name: 'Auto', slug: 'auto', children: [
      { name: 'Mașini', slug: 'masini' },
      { name: 'Piese și accesorii', slug: 'piese' },
      { name: 'Motociclete', slug: 'moto' },
    ]
  },
  { name: 'Imobiliare', slug: 'imobiliare', children: [
      { name: 'Apartamente', slug: 'apartamente' },
      { name: 'Case', slug: 'case' },
      { name: 'Terenuri', slug: 'terenuri' },
      { name: 'Închiriere', slug: 'inchiriere' },
    ]
  },
  { name: 'Electronice', slug: 'electronice', children: [
      { name: 'Telefoane', slug: 'telefoane' },
      { name: 'Laptopuri', slug: 'laptopuri' },
      { name: 'PC Gaming', slug: 'pc-gaming' },
      { name: 'TV/Audio/Foto', slug: 'tv-audio-foto' },
    ]
  },
  { name: 'Servicii', slug: 'servicii', children: [
      { name: 'Reparații', slug: 'reparatii' },
      { name: 'Transport', slug: 'transport' },
      { name: 'IT & Freelance', slug: 'it-freelance' },
    ]
  },
  { name: 'Locuri de muncă', slug: 'joburi', children: [
      { name: 'IT', slug: 'it' },
      { name: 'Construcții', slug: 'constructii' },
      { name: 'Vânzări', slug: 'vanzari' },
    ]
  },
  { name: 'Casă și grădină', slug: 'casa-gradina' },
  { name: 'Pentru copii', slug: 'copii' },
  { name: 'Animale', slug: 'animale' },
  { name: 'Sport și hobby', slug: 'sport-hobby' },
];

async function main() {
  // Locations
  for (const r of regions) {
    await prisma.location.create({ data: r });
  }

  // Categories
  for (const cat of categories) {
    const { children, ...root } = cat as any;
    const created = await prisma.category.create({ data: root });
    if (children?.length) {
      for (const c of children) {
        await prisma.category.create({ data: { ...c, parentId: created.id } });
      }
    }
  }
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
