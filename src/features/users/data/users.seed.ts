import type { User } from "../model/user.types";

const PEOPLE = [
  ["علی متین", "ali.matin"],
  ["بهار گلستانی", "bahar.golestani"],
  ["مهسا رضایی", "mahsa.rezaei"],
  ["امیرحسین نادری", "amir.naderi"],
  ["سارا افشاری", "sara.afshari"],
  ["کیانوش مرادی", "kian.moradi"],
  ["نیلوفر توکلی", "niloufar.tavakoli"],
  ["آرمان کریمی", "arman.karimi"],
  ["نگار اکبری", "negar.akbari"],
  ["پارسا شریفی", "parsa.sharifi"],
  ["مریم خلیلی", "maryam.khalili"],
  ["اشکان زمانی", "ashkan.zamani"],
] as const;

const ORGANIZATIONS = [
  ["شرکت راهکار سپید", "rahkar.sepid"],
  ["گروه توسعه آبان", "tosee.aban"],
  ["مؤسسه داده‌پرداز نوین", "dadeh.novin"],
  ["شرکت افق هوشمند", "ofogh.smart"],
] as const;

const makeNationalCode = (index: number) => {
  const base = String(125_430_100 + index * 7_913)
    .slice(-9)
    .padStart(9, "0");
  let sum = 0;
  for (let digitIndex = 0; digitIndex < 9; digitIndex += 1) {
    sum += Number(base[digitIndex]) * (10 - digitIndex);
  }
  const remainder = sum % 11;
  const checkDigit = remainder < 2 ? remainder : 11 - remainder;
  return `${base}${checkDigit}`;
};

export const createSeedUsers = (): User[] =>
  Array.from({ length: 48 }, (_, index) => {
    const isOrganization = index % 5 === 4;
    const identity =
      (isOrganization
        ? ORGANIZATIONS[index % ORGANIZATIONS.length]
        : PEOPLE[index % PEOPLE.length]) ?? PEOPLE[0];
    const sequence = index + 1;
    const username = `${identity[1]}.${sequence}`;
    const accountStatus = index % 6 === 0 ? "unassigned" : index % 4 === 0 ? "inactive" : "active";
    const approvalStatus = index % 5 === 0 ? "pending" : index % 3 === 0 ? "rejected" : "approved";

    return {
      id: `usr-${String(sequence).padStart(3, "0")}`,
      username,
      displayName: identity[0],
      profileKind: isOrganization ? "organizational" : "personal",
      userType: index % 3 === 0 ? "admin" : index % 3 === 1 ? "supervisor" : "sso_user",
      identityType: isOrganization ? "legal" : "individual",
      nationalId: isOrganization
        ? `140${String(10_000_000 + index * 1_337).slice(-8)}`
        : makeNationalCode(sequence),
      registrationSource: index % 2 === 0 ? "system" : "government_portal",
      email: `${username}@example.com`,
      mobile: `0912${String(1_000_000 + index * 7_931).slice(-7)}`,
      profileUrl: `https://profiles.example.com/${username}`,
      credit: Number((250_000 + index * 12_750.5).toFixed(2)),
      approvalStatus,
      accountStatus,
      roles: index % 3 === 0 ? ["مدیر سامانه"] : ["کارشناس کاربران"],
      groups: index % 2 === 0 ? ["عملیات"] : ["پشتیبانی"],
      plans: index % 4 === 0 ? ["حرفه‌ای"] : ["پایه"],
      gateway: index % 3 === 0 ? "درگاه آبی" : null,
      createdAt: new Date(Date.UTC(2025, index % 12, (index % 27) + 1, 8, 30)).toISOString(),
      lastLoginAt:
        index % 7 === 0
          ? null
          : new Date(Date.UTC(2026, 6, (index % 27) + 1, 7 + (index % 9), 15)).toISOString(),
    } satisfies User;
  });
