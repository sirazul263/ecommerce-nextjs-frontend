import { z } from "zod";

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(8, "Current Password must be at least 8 characters")
      .max(256, "Current Password must be at best 256 characters"),
    newPassword: z
      .string()
      .min(8, "New Password must be at least 8 characters")
      .max(256, "New Password must be at best 256 characters"),
    confirmNewPassword: z
      .string()
      .min(8, "New Password must be at least 8 characters")
      .max(256, "New Password must be at best 256 characters"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    path: ["new_password_confirmation"],
    message: "Passwords do not match",
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    path: ["new_password"],
    message: "New password must be different from current password",
  });
