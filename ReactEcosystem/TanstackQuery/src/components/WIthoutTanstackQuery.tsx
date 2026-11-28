import { useState, useEffect } from "react";

export default function WIthoutTanstackQuery() {
  const [id, setId] = useState(1);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let race = false;

    const handleFetch = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/todos/${id}`
        );
        if (race) return;

        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }

        const result = await res.json();
        setData(result);
      } catch (e: any) {
        setError(e.message || "Something went wrong");
      }
    };

    handleFetch();

    return () => {
      race = true;
    };
  }, [id]);

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {data && <h1>{JSON.stringify(data)}</h1>}

      <button onClick={()=>setId((prev)=>prev+1)} className="px-3 py-2 bg-black text-white cursor-pointer">Next</button>
    </div>
  );
}
