import { useEffect, useState } from "react";
import { authBaseURL } from "@/lib/auth-client";

export type OrderStatus = "CREATED" | "UPDATED" | "ORDERED" | "RAISED" | "DELIVERED";

export type PurchaseOrderSummary = {
  id:             string;
  orderRefNumber: number;
  status:         OrderStatus;
  createdAt:      string;
  orderedAt:      string | null;
  raisedAt:       string | null;
  deliveredAt:    string | null;
  vendor:         { name: string } | null;
  location:       { name: string };
  itemCount:      number;
  totalQty:       number;
};

export function usePurchaseOrders(locationId: string, status = "all") {
  const [data, setData]       = useState<PurchaseOrderSummary[] | null>(null);
  const [error, setError]     = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    async function load() {
      try {
        const qs  = status !== "all" ? `?status=${status}` : "";
        const res = await fetch(`${authBaseURL}/api/inventory/${locationId}/orders${qs}`);
        if (!res.ok) throw new Error(`Orders failed with ${res.status}`);
        const payload = (await res.json()) as PurchaseOrderSummary[];
        if (mounted) { setData(payload); setError(null); }
      } catch (e) {
        if (mounted) setError(e instanceof Error ? e.message : "Unable to load orders.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    void load();
    return () => { mounted = false; };
  }, [locationId, status]);

  return { data, error, loading };
}
