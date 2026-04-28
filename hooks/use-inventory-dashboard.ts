import { useEffect, useState } from "react";
import { authBaseURL } from "@/lib/auth-client";

export type InventoryDashboard = {
  summary: {
    retailProducts:     number;
    consumableProducts: number;
    lowStockRetail:     number;
    lowStockConsumable: number;
    transfersIn:        number;
    transfersOut:       number;
  };
  lowStock: {
    id:          string;
    productName: string;
    productCode: string;
    quantity:    number;
    reorderAt:   number | null;
    unit:        string;
  }[];
};

export function useInventoryDashboard(locationId: string) {
  const [data, setData]       = useState<InventoryDashboard | null>(null);
  const [error, setError]     = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    async function load() {
      try {
        const res = await fetch(`${authBaseURL}/api/inventory/${locationId}/dashboard`);
        if (!res.ok) throw new Error(`Dashboard failed with ${res.status}`);
        const payload = (await res.json()) as InventoryDashboard;
        if (mounted) { setData(payload); setError(null); }
      } catch (e) {
        if (mounted) setError(e instanceof Error ? e.message : "Unable to load dashboard.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    void load();
    return () => { mounted = false; };
  }, [locationId]);

  return { data, error, loading };
}
