import { useEffect, useState } from "react";

import { authBaseURL } from "@/lib/auth-client";

type DashboardData = {
  actions: { id: string; title: string }[];
  appointments: {
    id: string;
    locationName: string;
    note: string;
    windowLabel: string;
  }[];
  stores: {
    id: string;
    managerName: string;
    name: string;
    serviceQueueLabel: string;
    stockAlert: string;
    type: string;
  }[];
  transfers: {
    fromName: string;
    id: string;
    sku: string;
    toName: string;
    units: number;
  }[];
};

export function useDashboardData() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const response = await fetch(`${authBaseURL}/api/dashboard`);

        if (!response.ok) {
          throw new Error(`Dashboard request failed with ${response.status}`);
        }

        const payload = (await response.json()) as DashboardData;

        if (isMounted) {
          setData(payload);
          setError(null);
        }
      } catch (loadError) {
        if (isMounted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load dashboard data.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, error, loading };
}
