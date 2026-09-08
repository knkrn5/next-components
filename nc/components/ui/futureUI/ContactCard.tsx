"use client";

import React from "react";

/**
 * TransmissionCard
 * A "dossier" style info card — cream stock, typewriter type, a slightly
 * mis-registered red outline (like a duplicate print pass that didn't quite
 * line up), and dashed leader lines under each field. Sensitive fields
 * (email / phone) are masked by default.
 *
 * Usage:
 *   <TransmissionCard
 *     caseNumber="0042"
 *     fullName="Ayush Sharma"
 *     email="ayushsharma@gmail.com"
 *     age={21}
 *     phone="+919876549584"
 *   />
 */

interface TransmissionCardProps {
  caseNumber?: string;
  fullName: string;
  email: string;
  age: number | string;
  phone: string;
  /** Mask email/phone like the reference card. Defaults to true. */
  masked?: boolean;
  className?: string;
}

function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return email.toUpperCase();
  const first = local[0]?.toUpperCase() ?? "";
  const stars = "*".repeat(Math.max(local.length - 1, 3));
  return `${first}${stars}@${domain.toUpperCase()}`;
}

function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  const last4 = digits.slice(-4);
  const countryDigits = digits.length > 10 ? digits.slice(0, digits.length - 10) : "91";
  return `+${countryDigits} *** *** ${last4}`;
}

const FIELDS: Array<{
  label: string;
  getValue: (p: TransmissionCardProps) => string;
}> = [
  { label: "FULL NAME", getValue: (p) => p.fullName.toUpperCase() },
  {
    label: "EMAIL ADDRESS",
    getValue: (p) => (p.masked === false ? p.email : maskEmail(p.email)),
  },
  { label: "AGE", getValue: (p) => String(p.age) },
  {
    label: "PHONE NUMBER",
    getValue: (p) => (p.masked === false ? p.phone : maskPhone(p.phone)),
  },
];

export default function TransmissionCard(props: TransmissionCardProps) {
  const { caseNumber = "0001", className = "" } = props;

  return (
    <div className={`relative w-full max-w-md ${className}`} style={{ fontFamily: "'Courier New', ui-monospace, monospace" }}>
      {/* mis-registered red duplicate outline, sits behind the card */}
      <div
        className="absolute inset-0 border-[3px] border-red-600/90 rounded-[2px]"
        style={{ transform: "rotate(-4deg) translate(-6px, 5px)" }}
        aria-hidden="true"
      />

      {/* main card */}
      <div
        className="relative border-[3px] border-red-600 rounded-[2px] px-7 py-6 sm:px-9 sm:py-8 shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
        style={{
          backgroundColor: "#efe9d2",
          transform: "rotate(-2deg)",
        }}
      >
        {/* header */}
        <div className="mb-5 border-b-2 border-dashed border-black/50 pb-3">
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.12em] text-black/80">
            INCOMING TRANSMISSION · CASE #{caseNumber}
          </p>
        </div>

        {/* fields */}
        <dl className="space-y-3">
          {FIELDS.map((field) => (
            <div
              key={field.label}
              className="flex items-end justify-between gap-3 border-b border-dashed border-black/40 pb-1"
            >
              <dt className="text-[11px] sm:text-xs font-bold tracking-[0.08em] text-black/80 whitespace-nowrap">
                {field.label}:
              </dt>
              <dd className="text-[11px] sm:text-xs font-semibold tracking-[0.04em] text-black/90 text-right truncate">
                {field.getValue(props)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}