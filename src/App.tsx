import "./App.css";
import { InventoryTable } from "./components/InventoryTable";

import { useEffect, useState } from "react";
import { type Inventory } from "./types/Inventory";

const url = "http://localhost:3001/inventorys";

function App() {
  const [inventory, setInventory] = useState<Array<Inventory>>([]);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadInventory() {
      try {
        const res = await fetch(url);

        if (!res.ok) {
          throw new Error(`Error fetching from ${url}`);
        }
        const data = await res.json();
        if (!cancelled) setInventory(data);
      } catch (err) {
        if (!cancelled)
          setError(err instanceof Error ? err : new Error("Unknown error"));
        setInventory([]);
        throw err;
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInventory();

    return () => {
      cancelled = true;
    };
  }, []);

  if (error) throw error;

  if (loading) return <div className="container">Loading…</div>;

  return (
    <div className="container">
      <InventoryTable data={inventory} />
    </div>
  );
}

export default App;
