import { prisma } from "../config/prisma";
import { redis } from "../config/redis";
import { NotFoundError } from "../errors/NotFoundError";
import { slugify } from "../utils/slug";
import type {
  PropertyQueryInput,
  CreatePropertyInput,
  UpdatePropertyInput,
} from "../schemas/property.schema";

export const propertyService = {
  async listPublic(query: PropertyQueryInput) {
    const {
      page,
      limit,
      sort,
      type,
      city,
      district,
      developerId,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
    } = query;
    const skip = (page - 1) * limit;

    // Build location filter (merge city + district into one object)
    const locationFilter: Record<string, unknown> = {};
    if (city) locationFilter.city = { contains: city, mode: "insensitive" };
    if (district)
      locationFilter.district = { contains: district, mode: "insensitive" };

    // Build unit-level filters for price, bedrooms, bathrooms
    const unitFilter: Record<string, unknown> = {};
    if (minPrice || maxPrice) {
      unitFilter.price = {
        ...(minPrice && { gte: minPrice }),
        ...(maxPrice && { lte: maxPrice }),
      };
    }
    if (bedrooms !== undefined) unitFilter.bedrooms = { gte: bedrooms };
    if (bathrooms !== undefined) unitFilter.bathrooms = { gte: bathrooms };

    const where: Record<string, unknown> = {
      status: "PUBLISHED",
      ...(type && { type }),
      ...(developerId && { developerId }),
      ...(Object.keys(locationFilter).length > 0 && {
        location: locationFilter,
      }),
      ...(Object.keys(unitFilter).length > 0 && {
        units: { some: unitFilter },
      }),
    };

    const orderBy =
      sort === "newest"
        ? { createdAt: "desc" as const }
        : sort === "price-asc"
          ? { units: { _min: { price: "asc" as const } } }
          : sort === "price-desc"
            ? { units: { _min: { price: "desc" as const } } }
            : sort === "area-desc"
              ? { units: { _max: { areaSqm: "desc" as const } } }
              : { createdAt: "desc" as const };

    const [data, total] = await prisma.$transaction([
      prisma.property.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          developer: {
            select: { id: true, name: true, nameAr: true, logoUrl: true },
          },
          location: {
            select: {
              city: true,
              cityAr: true,
              district: true,
              districtAr: true,
            },
          },
          images: { take: 1, orderBy: { order: "asc" } },
          _count: { select: { units: true } },
        },
      }),
      prisma.property.count({ where }),
    ]);

    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  },

  async getBySlug(slug: string) {
    const cacheKey = `property:${slug}`;
    const cached = await redis.get(cacheKey);
    if (cached) return JSON.parse(cached);

    const property = await prisma.property.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: {
        developer: true,
        location: true,
        images: { orderBy: { order: "asc" } },
        units: { orderBy: { price: "asc" } },
      },
    });

    if (!property) throw new NotFoundError("Property not found");

    await redis.set(cacheKey, JSON.stringify(property), "EX", 120);
    return property;
  },

  async create(data: CreatePropertyInput) {
    const slug = slugify(data.title);
    return prisma.property.create({ data: { ...data, slug } });
  },

  async update(id: string, data: UpdatePropertyInput) {
    const property = await prisma.property.findUnique({ where: { id } });
    if (!property) throw new NotFoundError("Property not found");

    const updated = await prisma.property.update({ where: { id }, data });
    await redis.del(`property:${property.slug}`);
    return updated;
  },

  async archive(id: string) {
    const property = await prisma.property.findUnique({ where: { id } });
    if (!property) throw new NotFoundError("Property not found");

    const updated = await prisma.property.update({
      where: { id },
      data: { status: "ARCHIVED" },
    });

    await redis.del(`property:${property.slug}`);
    return updated;
  },
};
