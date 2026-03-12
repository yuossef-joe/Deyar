// ==========================================
// DEYAR — Booking Form Component
// ==========================================

"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Unit, Property } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { bookingsApi } from "@/lib/api";

const bookingSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Invalid email address"),
  customerPhone: z.string().min(9, "Phone number must be at least 9 digits"),
  notes: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  unit: Unit;
  property: Property;
  onSuccess?: (bookingRef: string) => void;
  onCancel?: () => void;
}

export default function BookingForm({
  unit,
  property,
  onSuccess,
  onCancel,
}: BookingFormProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    if (step === 2) {
      setStep(3);
      return;
    }

    setIsSubmitting(true);
    setError("");
    try {
      const res = await bookingsApi.create({
        unitId: unit.id,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        notes: data.notes,
      });
      onSuccess?.(res.data.data.bookingReference);
    } catch (err: unknown) {
      const errorMessage =
        err && typeof err === "object" && "response" in err
          ? (err as { response?: { data?: { error?: { message?: string } } } })
              .response?.data?.error?.message
          : undefined;
      setError(errorMessage || "Failed to create booking");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border p-6 max-w-lg mx-auto">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {["Unit Info", "Your Info", "Review"].map((label, i) => (
          <div key={label} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step > i + 1
                  ? "bg-green-500 text-white"
                  : step === i + 1
                    ? "bg-primary text-white"
                    : "bg-gray-200 text-gray-500"
              }`}>
              {step > i + 1 ? "✓" : i + 1}
            </div>
            <span className="ml-2 text-sm hidden sm:inline">{label}</span>
            {i < 2 && <div className="w-8 sm:w-16 h-px bg-gray-300 mx-2" />}
          </div>
        ))}
      </div>

      {/* Step 1: Unit Info */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Unit Details</h3>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <p>
              <span className="text-gray-500">Property:</span> {property.title}
            </p>
            <p>
              <span className="text-gray-500">Unit:</span> {unit.unitNumber} (
              {unit.unitType})
            </p>
            {unit.bedrooms && (
              <p>
                <span className="text-gray-500">Bedrooms:</span> {unit.bedrooms}
              </p>
            )}
            {unit.areaSqm && (
              <p>
                <span className="text-gray-500">Area:</span> {unit.areaSqm} sqm
              </p>
            )}
            <p className="text-primary font-bold text-lg">
              {formatCurrency(unit.price, unit.currency)}
            </p>
          </div>
          <button
            onClick={() => setStep(2)}
            className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Continue
          </button>
        </div>
      )}

      {/* Step 2: Customer Info */}
      {step === 2 && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <h3 className="text-lg font-semibold">Your Information</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              {...register("customerName")}
              className="w-full border rounded-lg px-3 py-2"
            />
            {errors.customerName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.customerName.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              {...register("customerEmail")}
              type="email"
              className="w-full border rounded-lg px-3 py-2"
            />
            {errors.customerEmail && (
              <p className="text-red-500 text-sm mt-1">
                {errors.customerEmail.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              {...register("customerPhone")}
              type="tel"
              className="w-full border rounded-lg px-3 py-2"
            />
            {errors.customerPhone && (
              <p className="text-red-500 text-sm mt-1">
                {errors.customerPhone.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes (optional)
            </label>
            <textarea
              {...register("notes")}
              rows={3}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 border py-3 rounded-lg font-medium">
              Back
            </button>
            <button
              type="submit"
              className="flex-1 bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90">
              Review Booking
            </button>
          </div>
        </form>
      )}

      {/* Step 3: Review */}
      {step === 3 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Review & Confirm</h3>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
            <p>
              <span className="text-gray-500">Property:</span> {property.title}
            </p>
            <p>
              <span className="text-gray-500">Unit:</span> {unit.unitNumber}
            </p>
            <p>
              <span className="text-gray-500">Price:</span>{" "}
              {formatCurrency(unit.price, unit.currency)}
            </p>
            <hr className="my-2" />
            <p>
              <span className="text-gray-500">Name:</span>{" "}
              {getValues("customerName")}
            </p>
            <p>
              <span className="text-gray-500">Email:</span>{" "}
              {getValues("customerEmail")}
            </p>
            <p>
              <span className="text-gray-500">Phone:</span>{" "}
              {getValues("customerPhone")}
            </p>
            {getValues("notes") && (
              <p>
                <span className="text-gray-500">Notes:</span>{" "}
                {getValues("notes")}
              </p>
            )}
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex-1 border py-3 rounded-lg font-medium">
              Back
            </button>
            <button
              onClick={handleSubmit(onSubmit)}
              disabled={isSubmitting}
              className="flex-1 bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50">
              {isSubmitting ? "Submitting..." : "Confirm Booking"}
            </button>
          </div>
        </div>
      )}

      {onCancel && (
        <button
          onClick={onCancel}
          className="w-full text-center text-gray-500 text-sm mt-4 hover:underline">
          Cancel
        </button>
      )}
    </div>
  );
}
