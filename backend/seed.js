require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

const categoryDefinitions = [
  { name: "Smartphone & Tablet", slug: "smartphone-tablet", isActive: true },
  { name: "Laptop & Komputer", slug: "laptop-komputer", isActive: true },
  { name: "Audio & Headphone", slug: "audio-headphone", isActive: true },
  { name: "Gaming", slug: "gaming", isActive: true },
  {
    name: "Wearable & Smartwatch",
    slug: "wearable-smartwatch",
    isActive: true,
  },
  { name: "Aksesoris Gadget", slug: "aksesoris-gadget", isActive: true },
  { name: "Sepatu", slug: "sepatu", isActive: false },
];

const products = [
  {
    name: "iPhone 15 Pro 128GB",
    category: "Smartphone",
    categorySlug: "smartphone-tablet",
    price: 12999000,
    oldPrice: 14999000,
    discount: 13,
    rating: 4.9,
    reviews: 128,
    stock: 10,
    image: "/images/products/iphone-15-pro.webp",
    description: "iPhone 15 Pro dengan penyimpanan 128GB.",
  },
  {
    name: "MacBook Air M2",
    category: "Laptop",
    categorySlug: "laptop-komputer",
    price: 14999000,
    oldPrice: 16999000,
    discount: 12,
    rating: 4.8,
    reviews: 96,
    stock: 5,
    image: "/images/products/macbook-air-m2.webp",
    description: "Apple MacBook Air dengan chip M2.",
  },
  {
    name: "Nike Air Jordan",
    category: "Sepatu",
    categorySlug: "sepatu",
    price: 1899000,
    oldPrice: 2499000,
    discount: 24,
    rating: 4.8,
    reviews: 214,
    stock: 15,
    image: "/images/products/nike-air-jordan.webp",
    description: "Sepatu Nike Air Jordan.",
  },
  {
    name: "Sony WH-1000XM5",
    category: "Aksesoris",
    categorySlug: "audio-headphone",
    price: 4299000,
    oldPrice: 4999000,
    discount: 14,
    rating: 4.9,
    reviews: 187,
    stock: 20,
    image: "/images/products/sony-wh1000xm5.webp",
    description: "Headphone Sony WH-1000XM5.",
  },
  {
    name: "Gaming Mouse RGB",
    category: "Gaming",
    categorySlug: "gaming",
    price: 299000,
    oldPrice: 499000,
    discount: 40,
    rating: 4.7,
    reviews: 85,
    stock: 25,
    image: "/images/products/gaming-mouse.webp",
    description: "Mouse gaming RGB.",
  },
  {
    name: "Smartwatch Sport",
    category: "Elektronik",
    categorySlug: "wearable-smartwatch",
    price: 599000,
    oldPrice: 899000,
    discount: 33,
    rating: 4.6,
    reviews: 72,
    stock: 12,
    image: "/images/products/smartwatch-sport.webp",
    description: "Smartwatch untuk aktivitas olahraga.",
  },
  {
    name: "Wireless Headphones",
    category: "Accessories",
    categorySlug: "audio-headphone",
    price: 499000,
    discount: 0,
    rating: 4.7,
    reviews: 0,
    stock: 20,
    image: "/images/products/sony-wh1000xm5.webp",
    description: "Headphone wireless untuk kebutuhan sehari-hari.",
  },
];

async function main() {
  const categories = new Map();

  for (const definition of categoryDefinitions) {
    const category = await prisma.category.upsert({
      where: { slug: definition.slug },
      update: definition,
      create: definition,
    });

    categories.set(category.slug, category);
  }

  for (const product of products) {
    const { categorySlug, ...productData } = product;
    const category = categories.get(categorySlug);

    await prisma.product.upsert({
      where: {
        name: product.name,
      },
      update: { ...productData, categoryId: category.id },
      create: { ...productData, categoryId: category.id },
    });
  }

  console.log("Berhasil memasukkan 7 produk Marchel Store!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });