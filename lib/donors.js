// Хандивлагчдын мэдээлэл — хоосон.
// Энэхүү жагсаалтыг шинэчлэх 2 арга:
//   1. CSV-ээс автомат үүсгэх (UTF-8 encoded):
//        node scripts/build-donors.mjs <path-to-csv>
//   2. Гараар нэмэх — доорх массивт:
//        { name: "...", tier: "ochir" | "altan" | "mongon" | "hurel" | "erhem" | "hundet" | "donor",
//          amount: <USD>, date: "YYYY-MM-DD" }

export const donors = [];

// Нэргүй (нэрээ нийтэд зарлахыг хүсээгүй) хандивлагчдын тоо.
export const anonymousCount = 0;
