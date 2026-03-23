import { prisma } from "../config/prisma";
import { generateBookingRef } from "../utils/generate-booking-ref";
import { ConflictError } from "../errors/ConflictError";
import { NotFoundError } from "../errors/NotFoundError";
import { ValidationError } from "../errors/ValidationError";
import type {
  CreateBookingInput,
  BookingQueryInput,
  UpdateBookingStatusInput,
} from "../schemas/booking.schema";

const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["COMPLETED", "CANCELLED"],
  CANCELLED: [],
  COMPLETED: [],
};

export const bookingService = {
  async create(userId: string, data: CreateBookingInput) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user?.isEmailVerified) {
      throw new ValidationError("Email verification required before booking");
    }

    const booking = await prisma.$transaction(async (tx) => {
      const unit = await tx.unit.findUnique({
        where: { id: data.unitId },
        include: { property: { select: { status: true } } },
      });

      if (!unit) throw new NotFoundError("Unit not found");
      if (unit.property.status !== "PUBLISHED")
        throw new NotFoundError("Property not found");
      if (unit.availability !== "AVAILABLE")
        throw new ConflictError("UNIT_UNAVAILABLE");

      await tx.unit.update({
        where: { id: data.unitId },
        data: { availability: "RESERVED" },
      });

      const referenceNumber = generateBookingRef();

      return tx.booking.create({
        data: {
          referenceNumber,
          status: "PENDING",
          userId,
          propertyId: unit.propertyId,
          unitId: data.unitId,
          notes: data.notes,
        },
        include: {
          property: { select: { title: true, titleAr: true, slug: true } },
          unit: { select: { unitIdentifier: true, type: true, price: true } },
        },
      });
    });

    return booking;
  },

  async listByUser(userId: string, query: BookingQueryInput) {
    const { page, limit, status } = query;
    const skip = (page - 1) * limit;
    const where = { userId, ...(status && { status }) };

    const [data, total] = await prisma.$transaction([
      prisma.booking.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          property: {
            select: {
              title: true,
              titleAr: true,
              slug: true,
              images: { take: 1, orderBy: { order: "asc" } },
            },
          },
          unit: { select: { unitIdentifier: true, type: true, price: true } },
        },
      }),
      prisma.booking.count({ where }),
    ]);

    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  },

  async getOne(id: string, userId: string) {
    const booking = await prisma.booking.findFirst({
      where: { id, userId },
      include: {
        property: {
          include: {
            images: { orderBy: { order: "asc" } },
            location: true,
            developer: true,
          },
        },
        unit: true,
      },
    });

    if (!booking) throw new NotFoundError("Booking not found");
    return booking;
  },

  async cancel(id: string, userId: string) {
    const booking = await prisma.booking.findFirst({ where: { id, userId } });
    if (!booking) throw new NotFoundError("Booking not found");
    if (booking.status !== "PENDING") {
      throw new ValidationError("Only PENDING bookings can be cancelled");
    }

    const [updated] = await prisma.$transaction([
      prisma.booking.update({ where: { id }, data: { status: "CANCELLED" } }),
      prisma.unit.update({
        where: { id: booking.unitId },
        data: { availability: "AVAILABLE" },
      }),
    ]);

    return updated;
  },

  async updateStatus(id: string, data: UpdateBookingStatusInput) {
    const booking = await prisma.booking.findUnique({ where: { id } });
    if (!booking) throw new NotFoundError("Booking not found");

    const allowed = ALLOWED_TRANSITIONS[booking.status] ?? [];
    if (!allowed.includes(data.status)) {
      throw new ValidationError(
        `Cannot transition from ${booking.status} to ${data.status}`,
      );
    }

    const updateData: Record<string, unknown> = {
      status: data.status,
      ...(data.adminNotes && { adminNotes: data.adminNotes }),
      ...(data.cancellationReason && {
        cancellationReason: data.cancellationReason,
      }),
    };

    if (data.status === "CANCELLED") {
      const [updated] = await prisma.$transaction([
        prisma.booking.update({ where: { id }, data: updateData }),
        prisma.unit.update({
          where: { id: booking.unitId },
          data: { availability: "AVAILABLE" },
        }),
      ]);
      return updated;
    }

    return prisma.booking.update({ where: { id }, data: updateData });
  },
};
