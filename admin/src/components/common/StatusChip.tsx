// ==========================================
// DEYAR Admin — Status Chip
// ==========================================

import React from "react";
import { Chip, ChipProps } from "@mui/material";

const statusColors: Record<string, { bg: string; color: string }> = {
  active: { bg: "#E8F5E9", color: "#2E7D32" },
  inactive: { bg: "#FFEBEE", color: "#C62828" },
  suspended: { bg: "#FFF3E0", color: "#E65100" },
  pending: { bg: "#FFF3E0", color: "#E65100" },
  confirmed: { bg: "#E3F2FD", color: "#1565C0" },
  completed: { bg: "#E8F5E9", color: "#2E7D32" },
  cancelled: { bg: "#FFEBEE", color: "#C62828" },
  rejected: { bg: "#FFEBEE", color: "#C62828" },
  available: { bg: "#E8F5E9", color: "#2E7D32" },
  sold: { bg: "#E3F2FD", color: "#1565C0" },
  reserved: { bg: "#FFF3E0", color: "#E65100" },
  published: { bg: "#E8F5E9", color: "#2E7D32" },
  draft: { bg: "#F5F5F5", color: "#757575" },
};

interface StatusChipProps extends Omit<ChipProps, "label"> {
  status: string;
  label?: string;
}

const StatusChip: React.FC<StatusChipProps> = ({ status, label, ...props }) => {
  const normalized = status.toLowerCase();
  const colors = statusColors[normalized] || {
    bg: "#F5F5F5",
    color: "#757575",
  };

  return (
    <Chip
      label={label || status.charAt(0).toUpperCase() + status.slice(1)}
      size="small"
      sx={{
        backgroundColor: colors.bg,
        color: colors.color,
        fontWeight: 600,
        fontSize: "0.75rem",
      }}
      {...props}
    />
  );
};

export default StatusChip;
