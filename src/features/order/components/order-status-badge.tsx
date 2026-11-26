"use client";

import { Badge } from "@/components/ui/badge";
import useStatusLabel from "@/features/order/hooks/useStatusLabel";

// Status meanings are undocumented in the spec; see useStatusLabel.
export default function OrderStatusBadge({
  status,
  variant = "secondary",
}: {
  status: string;
  variant?: "default" | "secondary" | "outline";
}) {
  const statusLabel = useStatusLabel();

  return <Badge variant={variant}>{statusLabel(status)}</Badge>;
}
