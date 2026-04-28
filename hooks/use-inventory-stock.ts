import { useEffect, useState } from "react";
import { authBaseURL } from "@/lib/auth-client";

export type StockItem = {
  id:       string;
  quantity: number;
  reorderAt: number | null;
  product: {
    id:          string;
    name:        string;
    productCode: string;
    brand:       string | null;
    category:    string | null;
    msrp:        number | null;
    unit:        string;
  };
};

export function useInventoryStock(
  locationId: string,
  type: "retail" | "consumable",
  status = "all"
) {
  const [data, setData]       = useState<StockItem[] | null>(null);
  const [error, setError]     = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    async function load() {
      try {
        const qs  = status !== "all" ? `?status=${status}` : "";
        const res = await fetch(
          `${authBaseURL}/api/inventory/${locationId}/${type}${qs}`
        );
        if (!res.ok) throw new Error(`Stock failed with ${res.status}`);
        const payload = (await res.json()) as StockItem[];
        if (mounted) { setData(payload); setError(null); }
      } catch (e) {
        if (mounted) setError(e instanceof Error ? e.message : "Unable to load stock.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    void load();
    return () => { mounted = false; };
  }, [locationId, type, status]);

  return { data, error, loading };
}
