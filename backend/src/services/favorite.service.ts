import { prisma } from "../config/prisma";
import { NotFoundError } from "../errors/NotFoundError";
import { ConflictError } from "../errors/ConflictError";

export const favoriteService = {
  async list(userId: string) {
    return prisma.favorite.findMany({
      where: { userId },
      include: {
        property: {
          include: {
            images: { take: 1, orderBy: { order: "asc" } },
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
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  async add(userId: string, propertyId: string) {
    const property = await prisma.property.findFirst({
      where: { id: propertyId, status: "PUBLISHED" },
    });
    if (!property) throw new NotFoundError("Property not found");

    const existing = await prisma.favorite.findUnique({
      where: { userId_propertyId: { userId, propertyId } },
    });
    if (existing) throw new ConflictError("Property already in favorites");

    return prisma.favorite.create({ data: { userId, propertyId } });
  },

  async remove(userId: string, propertyId: string) {
    const favorite = await prisma.favorite.findUnique({
      where: { userId_propertyId: { userId, propertyId } },
    });
    if (!favorite) throw new NotFoundError("Favorite not found");

    return prisma.favorite.delete({
      where: { userId_propertyId: { userId, propertyId } },
    });
  },
};
