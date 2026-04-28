import { useEffect, useState } from "react";
import { authBaseURL } from "@/lib/auth-client";

export type LocationItem = {
  id:      string;
  name:    string;
  type:    "HEAD_OFFICE" | "CORPORATE" | "FRANCHISE";
  address: string | null;
};

export function useInventoryLocations() {
  const [data, setData]       = useState<LocationItem[] | null>(null);
  const [error, setError]     = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch(`${authBaseURL}/api/inventory/locations`);
        if (!res.ok) throw new Error(`Locations failed with ${res.status}`);
        const payload = (await res.json()) as LocationItem[];
        if (mounted) { setData(payload); setError(null); }
      } catch (e) {
        if (mounted) setError(e instanceof Error ? e.message : "Unable to load locations.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    void load();
    return () => { mounted = false; };
  }, []);

  return { data, error, loading };
}
