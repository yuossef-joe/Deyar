// ==========================================
// DEYAR — Profile Settings Page
// ==========================================

"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/hooks/use-auth";
import { authApi } from "@/lib/api";

const profileSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  phone: z.string().optional(),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(8),
    newPassword: z.string().min(8).regex(/[A-Z]/).regex(/[a-z]/).regex(/[0-9]/),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });

export default function ProfilePage() {
  const { user } = useAuth();
  const [profileMsg, setProfileMsg] = useState("");
  const [passwordMsg, setPasswordMsg] = useState("");

  const profileForm = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      phone: user?.phone || "",
    },
  });

  const passwordForm = useForm({
    resolver: zodResolver(passwordSchema),
  });

  const updateProfile = async (data: z.infer<typeof profileSchema>) => {
    try {
      await authApi.updateMe(data);
      setProfileMsg("Profile updated successfully");
    } catch {
      setProfileMsg("Failed to update profile");
    }
  };

  const changePassword = async (data: z.infer<typeof passwordSchema>) => {
    try {
      await authApi.changePassword(data.currentPassword, data.newPassword);
      setPasswordMsg("Password changed successfully");
      passwordForm.reset();
    } catch {
      setPasswordMsg("Failed to change password");
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>

      {/* Personal Info */}
      <div className="bg-white border rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Personal Information</h2>
        {profileMsg && (
          <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm mb-4">
            {profileMsg}
          </div>
        )}
        <form
          onSubmit={profileForm.handleSubmit(updateProfile)}
          className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name
              </label>
              <input
                {...profileForm.register("firstName")}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name
              </label>
              <input
                {...profileForm.register("lastName")}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              value={user?.email || ""}
              disabled
              className="w-full border rounded-lg px-3 py-2 bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <input
              {...profileForm.register("phone")}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90">
            Update Profile
          </button>
        </form>
      </div>

      {/* Change Password */}
      <div className="bg-white border rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Change Password</h2>
        {passwordMsg && (
          <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm mb-4">
            {passwordMsg}
          </div>
        )}
        <form
          onSubmit={passwordForm.handleSubmit(changePassword)}
          className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Current Password
            </label>
            <input
              {...passwordForm.register("currentPassword")}
              type="password"
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <input
              {...passwordForm.register("newPassword")}
              type="password"
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm New Password
            </label>
            <input
              {...passwordForm.register("confirmPassword")}
              type="password"
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
