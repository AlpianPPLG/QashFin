import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";

// Category keywords mapping for suggestions
const EXPENSE_KEYWORDS: Record<string, string[]> = {
  "Makanan & Minuman": [
    "makan", "food", "resto", "restaurant", "cafe", "kopi", "coffee", 
    "nasi", "mie", "bakso", "sate", "ayam", "ikan", "soto", "pecel",
    "gofood", "grabfood", "shopeefood", "warteg", "kantin", "lunch",
    "dinner", "breakfast", "sarapan", "minum", "drink", "jus", "teh",
  ],
  "Transportasi": [
    "grab", "gojek", "taxi", "ojol", "ojek", "trans", "bensin", "bbm",
    "pertamax", "solar", "parkir", "tol", "bus", "angkot", "kereta",
    "mrt", "lrt", "krl", "commuter", "uber", "maxim", "indriver",
  ],
  "Belanja": [
    "beli", "shop", "toko", "store", "mall", "indomaret", "alfamart",
    "supermarket", "hypermart", "carrefour", "giant", "hero", "ranch",
    "market", "pasar", "tokopedia", "shopee", "lazada", "bukalapak",
    "blibli", "jd.id", "zalora", "sociolla",
  ],
  "Tagihan": [
    "listrik", "pln", "air", "pdam", "gas", "internet", "wifi", "indihome",
    "firstmedia", "biznet", "telkom", "pulsa", "paket data", "spotify",
    "netflix", "youtube", "langganan", "subscription", "iuran",
  ],
  "Kesehatan": [
    "dokter", "obat", "apotek", "rumah sakit", "rs", "klinik", "kimia farma",
    "century", "guardian", "watson", "vitamin", "medis", "medical", "health",
    "farmasi", "pharmacy", "dental", "gigi", "mata", "lab", "tes",
  ],
  "Hiburan": [
    "game", "bioskop", "cinema", "movie", "film", "konser", "concert",
    "tiket", "ticket", "wisata", "liburan", "holiday", "vacation", "travel",
    "hotel", "resort", "airbnb", "traveloka", "tiket.com", "agoda",
  ],
  "Pendidikan": [
    "buku", "book", "sekolah", "kuliah", "kursus", "les", "private",
    "course", "training", "seminar", "workshop", "webinar", "udemy",
    "coursera", "skill", "tuition", "spp", "uang kuliah",
  ],
};

const INCOME_KEYWORDS: Record<string, string[]> = {
  "Gaji": [
    "gaji", "salary", "payroll", "upah", "honor", "honorarium",
    "tunjangan", "allowance", "bonus", "thb", "thr",
  ],
  "Freelance": [
    "freelance", "project", "proyek", "jasa", "fee", "konsultan",
    "consultant", "client", "klien", "service",
  ],
  "Investasi": [
    "dividen", "dividend", "bunga", "interest", "reksadana", "saham",
    "stock", "crypto", "bitcoin", "return", "profit", "investasi",
  ],
  "Bisnis": [
    "penjualan", "sales", "omset", "revenue", "pendapatan usaha",
    "bisnis", "business", "toko", "store", "jualan",
  ],
};

// POST /api/categories/suggest - Suggest category based on description
export const POST = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const body = await request.json();

    const { description, type } = body;

    if (!description || typeof description !== "string") {
      return NextResponse.json(
        { error: "Deskripsi diperlukan" },
        { status: 400 }
      );
    }

    if (!type || (type !== "INCOME" && type !== "EXPENSE")) {
      return NextResponse.json(
        { error: "Tipe transaksi tidak valid" },
        { status: 400 }
      );
    }

    const descLower = description.toLowerCase();
    const keywords = type === "EXPENSE" ? EXPENSE_KEYWORDS : INCOME_KEYWORDS;

    // Find matching category name based on keywords
    let suggestedCategoryName: string | null = null;
    let matchScore = 0;

    for (const [categoryName, categoryKeywords] of Object.entries(keywords)) {
      for (const keyword of categoryKeywords) {
        if (descLower.includes(keyword.toLowerCase())) {
          // Longer keyword = higher score
          if (keyword.length > matchScore) {
            matchScore = keyword.length;
            suggestedCategoryName = categoryName;
          }
        }
      }
    }

    // If no keyword match, try to find from user's transaction history
    if (!suggestedCategoryName) {
      // Look for similar descriptions in user's past transactions
      const similarTransactions = await prisma.transaction.findMany({
        where: {
          userId: user.userId,
          type: type,
          description: {
            contains: descLower.split(" ")[0], // Match first word
          },
        },
        include: {
          category: {
            select: { id: true, name: true },
          },
        },
        take: 3,
        orderBy: { createdAt: "desc" },
      });

      if (similarTransactions.length > 0) {
        // Return the most common category from similar transactions
        const categoryCount = new Map<string, { id: string; name: string; count: number }>();
        
        for (const trans of similarTransactions) {
          const key = trans.categoryId;
          const existing = categoryCount.get(key);
          if (existing) {
            existing.count++;
          } else {
            categoryCount.set(key, {
              id: trans.category.id,
              name: trans.category.name,
              count: 1,
            });
          }
        }

        const sortedCategories = Array.from(categoryCount.values())
          .sort((a, b) => b.count - a.count);

        if (sortedCategories.length > 0) {
          return NextResponse.json({
            suggestion: {
              categoryId: sortedCategories[0].id,
              categoryName: sortedCategories[0].name,
              confidence: "history",
              reason: "Berdasarkan transaksi serupa sebelumnya",
            },
          });
        }
      }
    }

    // If we have a keyword match, find the actual category
    if (suggestedCategoryName) {
      // Find category by name and type (categories are shared, not per-user)
      const category = await prisma.category.findFirst({
        where: {
          name: { contains: suggestedCategoryName },
          type: type,
        },
        select: { id: true, name: true },
      });

      if (category) {
        return NextResponse.json({
          suggestion: {
            categoryId: category.id,
            categoryName: category.name,
            confidence: "keyword",
            reason: `Cocok dengan kata kunci "${suggestedCategoryName}"`,
          },
        });
      }
    }

    // No suggestion found
    return NextResponse.json({
      suggestion: null,
    });
  } catch (error) {
    console.error("Category suggestion error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
