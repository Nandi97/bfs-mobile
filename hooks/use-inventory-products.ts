import { useEffect, useState } from "react";
import { authBaseURL } from "@/lib/auth-client";

export type ProductItem = {
  id:          string;
  productCode: string;
  name:        string;
  brand:       string | null;
  category:    string | null;
  unit:        { name: string; abbreviation: string } | null;
  msrp:        number | null;
  amount:      number | null;
  isKit:       boolean;
  isConsumable: boolean;
  isRetail:    boolean;
  stock:       { quantity: number; reorderAt: number | null } | null;
};

export function useInventoryProducts(
  locationId: string,
  search = "",
  type = "all"
) {
  const [data, setData]       = useState<ProductItem[] | null>(null);
  const [error, setError]     = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    async function load() {
      try {
        const p = new URLSearchParams();
        if (search)     p.set("search", search);
        if (type !== "all") p.set("type", type);
        const qs  = p.toString() ? `?${p.toString()}` : "";
        const res = await fetch(
          `${authBaseURL}/api/inventory/${locationId}/products${qs}`
        );
        if (!res.ok) throw new Error(`Products failed with ${res.status}`);
        const payload = (await res.json()) as ProductItem[];
        if (mounted) { setData(payload); setError(null); }
      } catch (e) {
        if (mounted) setError(e instanceof Error ? e.message : "Unable to load products.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    void load();
    return () => { mounted = false; };
  }, [locationId, search, type]);

  return { data, error, loading };
}
