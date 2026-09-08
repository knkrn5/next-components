"use client";

import { Toaster } from "react-hot-toast";
import { CircleCheck, CircleX } from "lucide-react";

const toastBaseStyle = {
  color: "#ffffff",
  borderRadius: "8px",
  fontWeight: 700,
  padding: "12px 14px",
} as const;

export default function GlobalToaster() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 5000,
        error: {
          icon: <CircleX className="text-white" size={20} />,
          style: {
            ...toastBaseStyle,
            background: "#dc2626",
          },
        },
        success: {
          icon: <CircleCheck className="text-white" size={20} />,
          style: {
            ...toastBaseStyle,
            background: "#16a34a",
          },
        },
      }}
    />
  );
}
