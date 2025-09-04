import { useEffect, useState } from "react";

export function useFetchAdvanced(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch(url);
        if (!res.ok) throw new Error("Gagal mengambil data");
        const json = await res.json();
        if (!ignore) setData(json.products || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, loading, error };
}
