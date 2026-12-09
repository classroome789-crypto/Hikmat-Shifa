// Modified for the independent student store template.
// app/policies/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return & Exchange Policy | HIKMAT-SHIFA",
  description:
    "Read HIKMAT-SHIFA return, exchange, refund, shipping, and inspection policy before placing your order.",
};

import PolicyPageClient from "./policy-client";

export default function PoliciesPage() {
  return <PolicyPageClient />;
}
