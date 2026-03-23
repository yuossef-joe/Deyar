import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ─── Locations ────────────────────────────────────────────────────────────
  const [cairo, alexandria, giza] = await Promise.all([
    prisma.location.upsert({
      where: { id: "loc-cairo-001" },
      update: {},
      create: {
        id: "loc-cairo-001",
        city: "Cairo",
        cityAr: "القاهرة",
        district: "New Cairo",
        districtAr: "القاهرة الجديدة",
        lat: 30.0444,
        lng: 31.2357,
      },
    }),
    prisma.location.upsert({
      where: { id: "loc-alex-001" },
      update: {},
      create: {
        id: "loc-alex-001",
        city: "Alexandria",
        cityAr: "الإسكندرية",
        district: "Smouha",
        districtAr: "سموحة",
        lat: 31.2001,
        lng: 29.9187,
      },
    }),
    prisma.location.upsert({
      where: { id: "loc-giza-001" },
      update: {},
      create: {
        id: "loc-giza-001",
        city: "Giza",
        cityAr: "الجيزة",
        district: "6th of October",
        districtAr: "السادس من أكتوبر",
        lat: 29.9792,
        lng: 31.1342,
      },
    }),
  ]);

  console.log("✅ Locations seeded");

  // ─── Developers ───────────────────────────────────────────────────────────
  const [orascom, palmHills, sodic] = await Promise.all([
    prisma.developer.upsert({
      where: { id: "dev-orascom-001" },
      update: {},
      create: {
        id: "dev-orascom-001",
        name: "Orascom Development",
        nameAr: "أوراسكوم للتطوير",
        description: "Leading Egyptian real estate developer",
        descriptionAr: "شركة رائدة في التطوير العقاري المصري",
      },
    }),
    prisma.developer.upsert({
      where: { id: "dev-palmhills-001" },
      update: {},
      create: {
        id: "dev-palmhills-001",
        name: "Palm Hills Developments",
        nameAr: "بالم هيلز للتطوير العقاري",
        description: "Premium residential and commercial properties",
        descriptionAr: "مشاريع سكنية وتجارية راقية",
      },
    }),
    prisma.developer.upsert({
      where: { id: "dev-sodic-001" },
      update: {},
      create: {
        id: "dev-sodic-001",
        name: "SODIC",
        nameAr: "سوديك",
        description: "Six of October Development & Investment",
        descriptionAr: "شركة السادس من أكتوبر للتطوير والاستثمار",
      },
    }),
  ]);

  console.log("✅ Developers seeded");

  // ─── Properties ───────────────────────────────────────────────────────────
  const property1 = await prisma.property.upsert({
    where: { slug: "villa-palm-hills-cairo" },
    update: {},
    create: {
      slug: "villa-palm-hills-cairo",
      title: "Luxury Villa in Palm Hills Cairo",
      titleAr: "فيلا فاخرة في بالم هيلز القاهرة",
      description:
        "Stunning 5-bedroom villa in the heart of New Cairo with private pool and garden.",
      descriptionAr:
        "فيلا مميزة من 5 غرف نوم في قلب القاهرة الجديدة مع حمام سباحة خاص وحديقة.",
      type: "VILLA",
      status: "PUBLISHED",
      isFeatured: true,
      amenities: ["Pool", "Garden", "Gym", "Security", "Parking"],
      developerId: palmHills.id,
      locationId: cairo.id,
    },
  });

  const property2 = await prisma.property.upsert({
    where: { slug: "apartment-sodic-october" },
    update: {},
    create: {
      slug: "apartment-sodic-october",
      title: "Modern Apartment in SODIC West",
      titleAr: "شقة عصرية في سوديك ويست",
      description:
        "Contemporary 3-bedroom apartment with panoramic views in 6th of October City.",
      descriptionAr:
        "شقة معاصرة من 3 غرف بإطلالات بانورامية في مدينة السادس من أكتوبر.",
      type: "APARTMENT",
      status: "PUBLISHED",
      isFeatured: false,
      amenities: ["Gym", "Security", "Parking", "Playground"],
      developerId: sodic.id,
      locationId: giza.id,
    },
  });

  const property3 = await prisma.property.upsert({
    where: { slug: "studio-orascom-alexandria" },
    update: {},
    create: {
      slug: "studio-orascom-alexandria",
      title: "Sea View Studio in Orascom Alexandria",
      titleAr: "استوديو بإطلالة بحرية في أوراسكوم الإسكندرية",
      description:
        "Cozy studio apartment with stunning Mediterranean sea views.",
      descriptionAr: "استوديو مريح بإطلالات رائعة على البحر الأبيض المتوسط.",
      type: "STUDIO",
      status: "PUBLISHED",
      isFeatured: true,
      amenities: ["Sea View", "Balcony", "Security"],
      developerId: orascom.id,
      locationId: alexandria.id,
    },
  });

  console.log("✅ Properties seeded");

  // ─── Units ────────────────────────────────────────────────────────────────
  await Promise.all([
    prisma.unit.upsert({
      where: { id: "unit-villa-a1" },
      update: {},
      create: {
        id: "unit-villa-a1",
        unitIdentifier: "V-A1",
        type: "VILLA",
        availability: "AVAILABLE",
        price: 12500000,
        areaSqm: 450,
        bedrooms: 5,
        bathrooms: 4,
        floor: 0,
        propertyId: property1.id,
      },
    }),
    prisma.unit.upsert({
      where: { id: "unit-apt-b1" },
      update: {},
      create: {
        id: "unit-apt-b1",
        unitIdentifier: "A-B1",
        type: "APARTMENT",
        availability: "AVAILABLE",
        price: 3200000,
        areaSqm: 145,
        bedrooms: 3,
        bathrooms: 2,
        floor: 4,
        propertyId: property2.id,
      },
    }),
    prisma.unit.upsert({
      where: { id: "unit-apt-b2" },
      update: {},
      create: {
        id: "unit-apt-b2",
        unitIdentifier: "A-B2",
        type: "APARTMENT",
        availability: "AVAILABLE",
        price: 3500000,
        areaSqm: 160,
        bedrooms: 3,
        bathrooms: 2,
        floor: 7,
        propertyId: property2.id,
      },
    }),
    prisma.unit.upsert({
      where: { id: "unit-studio-c1" },
      update: {},
      create: {
        id: "unit-studio-c1",
        unitIdentifier: "S-C1",
        type: "STUDIO",
        availability: "AVAILABLE",
        price: 850000,
        areaSqm: 55,
        bedrooms: 0,
        bathrooms: 1,
        floor: 3,
        propertyId: property3.id,
      },
    }),
  ]);

  console.log("✅ Units seeded");

  // ─── Content Pages ────────────────────────────────────────────────────────
  const pages = ["about", "faq", "terms", "privacy"] as const;
  for (const slug of pages) {
    await prisma.contentPage.upsert({
      where: { slug },
      update: {},
      create: {
        slug,
        title: slug.charAt(0).toUpperCase() + slug.slice(1),
        titleAr: {
          about: "عن ديار",
          faq: "الأسئلة الشائعة",
          terms: "الشروط والأحكام",
          privacy: "سياسة الخصوصية",
        }[slug],
        content: `<p>This is the ${slug} page content. Please update via admin dashboard.</p>`,
        contentAr: `<p>هذا هو محتوى صفحة ${slug}. يرجى التحديث عبر لوحة الإدارة.</p>`,
        isPublished: true,
      },
    });
  }

  console.log("✅ Content pages seeded");

  // ─── Users ────────────────────────────────────────────────────────────────
  const adminHash = await bcrypt.hash("Admin123!", 12);
  const customerHash = await bcrypt.hash("Customer123!", 12);

  await Promise.all([
    prisma.user.upsert({
      where: { email: "superadmin@deyar.com" },
      update: {},
      create: {
        firstName: "Super",
        lastName: "Admin",
        email: "superadmin@deyar.com",
        passwordHash: adminHash,
        role: "SUPER_ADMIN",
        status: "ACTIVE",
        isEmailVerified: true,
      },
    }),
    prisma.user.upsert({
      where: { email: "admin@deyar.com" },
      update: {},
      create: {
        firstName: "Admin",
        lastName: "User",
        email: "admin@deyar.com",
        passwordHash: adminHash,
        role: "ADMIN",
        status: "ACTIVE",
        isEmailVerified: true,
      },
    }),
    prisma.user.upsert({
      where: { email: "ahmed@example.com" },
      update: {},
      create: {
        firstName: "Ahmed",
        lastName: "Hassan",
        email: "ahmed@example.com",
        phone: "+201012345678",
        passwordHash: customerHash,
        role: "CUSTOMER",
        status: "ACTIVE",
        isEmailVerified: true,
      },
    }),
  ]);

  console.log("✅ Users seeded");
  console.log("");
  console.log("🎉 Seed complete!");
  console.log("");
  console.log("Test credentials:");
  console.log("  SUPER_ADMIN: superadmin@deyar.com / Admin123!");
  console.log("  ADMIN:       admin@deyar.com / Admin123!");
  console.log("  CUSTOMER:    ahmed@example.com / Customer123!");
}

main()
  .catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
