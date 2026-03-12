import { PrismaClient, TransactionType } from "@prisma/client";

const prisma = new PrismaClient();

const defaultCategories = [
  // Income Categories
  {
    name: "Gaji",
    type: TransactionType.INCOME,
    icon: "💼",
    color: "#10b981",
    isEssential: false,
    isDefault: true,
  },
  {
    name: "Freelance",
    type: TransactionType.INCOME,
    icon: "💻",
    color: "#3b82f6",
    isEssential: false,
    isDefault: true,
  },
  {
    name: "Investasi",
    type: TransactionType.INCOME,
    icon: "📈",
    color: "#8b5cf6",
    isEssential: false,
    isDefault: true,
  },
  {
    name: "Bonus",
    type: TransactionType.INCOME,
    icon: "🎁",
    color: "#f59e0b",
    isEssential: false,
    isDefault: true,
  },
  {
    name: "Lainnya",
    type: TransactionType.INCOME,
    icon: "💰",
    color: "#6b7280",
    isEssential: false,
    isDefault: true,
  },
  // Expense Categories - Essential
  {
    name: "Makanan & Minuman",
    type: TransactionType.EXPENSE,
    icon: "🍔",
    color: "#ef4444",
    isEssential: true,
    isDefault: true,
  },
  {
    name: "Transportasi",
    type: TransactionType.EXPENSE,
    icon: "🚗",
    color: "#f97316",
    isEssential: true,
    isDefault: true,
  },
  {
    name: "Tagihan & Utilitas",
    type: TransactionType.EXPENSE,
    icon: "💡",
    color: "#eab308",
    isEssential: true,
    isDefault: true,
  },
  {
    name: "Kesehatan",
    type: TransactionType.EXPENSE,
    icon: "🏥",
    color: "#22c55e",
    isEssential: true,
    isDefault: true,
  },
  {
    name: "Pendidikan",
    type: TransactionType.EXPENSE,
    icon: "📚",
    color: "#3b82f6",
    isEssential: true,
    isDefault: true,
  },
  // Expense Categories - Non-Essential
  {
    name: "Hiburan",
    type: TransactionType.EXPENSE,
    icon: "🎬",
    color: "#a855f7",
    isEssential: false,
    isDefault: true,
  },
  {
    name: "Belanja",
    type: TransactionType.EXPENSE,
    icon: "🛒",
    color: "#ec4899",
    isEssential: false,
    isDefault: true,
  },
  {
    name: "Langganan",
    type: TransactionType.EXPENSE,
    icon: "📱",
    color: "#14b8a6",
    isEssential: false,
    isDefault: true,
  },
  {
    name: "Sosial",
    type: TransactionType.EXPENSE,
    icon: "👥",
    color: "#f43f5e",
    isEssential: false,
    isDefault: true,
  },
  {
    name: "Olahraga & Fitness",
    type: TransactionType.EXPENSE,
    icon: "🏃",
    color: "#06b6d4",
    isEssential: false,
    isDefault: true,
  },
  {
    name: "Perawatan Diri",
    type: TransactionType.EXPENSE,
    icon: "💅",
    color: "#d946ef",
    isEssential: false,
    isDefault: true,
  },
  {
    name: "Lainnya",
    type: TransactionType.EXPENSE,
    icon: "📦",
    color: "#6b7280",
    isEssential: false,
    isDefault: true,
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing categories
  await prisma.category.deleteMany({
    where: { isDefault: true },
  });

  // Insert default categories
  for (const category of defaultCategories) {
    await prisma.category.create({
      data: category,
    });
  }

  console.log(`✅ Inserted ${defaultCategories.length} default categories`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
