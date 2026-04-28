import { useCallback, useEffect, useState } from "react";
import { authBaseURL } from "@/lib/auth-client";
import type { OrderStatus } from "@/hooks/use-purchase-orders";

export type OrderDetail = {
  id:               string;
  orderRefNumber:   number;
  status:           OrderStatus;
  createdAt:        string;
  orderedAt:        string | null;
  raisedAt:         string | null;
  deliveredAt:      string | null;
  invoiceNumber:    string | null;
  isInvoicePaid:    boolean;
  dateOfShipment:   string | null;
  dateOfDelivery:   string | null;
  addressOfDelivery: string | null;
  notes:            string | null;
  vendor:   { name: string; email: string | null; address: string | null } | null;
  location: { id: string; name: string; address: string | null };
  items: {
    id:                 string;
    productCode:        string;
    productName:        string;
    vendorPartNumber:   string | null;
    retailRaised:       number;
    consumableRaised:   number;
    retailReceived:     number;
    consumableReceived: number;
    notes:              string | null;
  }[];
};

export function useOrderDetail(locationId: string, orderId: string) {
  const [data, setData]       = useState<OrderDetail | null>(null);
  const [error, setError]     = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    let mounted = true;
    setLoading(true);
    try {
      const res = await fetch(
        `${authBaseURL}/api/inventory/${locationId}/orders/${orderId}`
      );
      if (!res.ok) throw new Error(`Order failed with ${res.status}`);
      const payload = (await res.json()) as OrderDetail;
      if (mounted) { setData(payload); setError(null); }
    } catch (e) {
      if (mounted) setError(e instanceof Error ? e.message : "Unable to load order.");
    } finally {
      if (mounted) setLoading(false);
    }
    return () => { mounted = false; };
  }, [locationId, orderId]);

  useEffect(() => { void load(); }, [load]);

  async function updateStatus(status: OrderStatus) {
    const res = await fetch(
      `${authBaseURL}/api/inventory/${locationId}/orders/${orderId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      }
    );
    if (!res.ok) throw new Error(`Status update failed with ${res.status}`);
    await load();
  }

  return { data, error, loading, refetch: load, updateStatus };
}
