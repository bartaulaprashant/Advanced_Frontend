import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

/*
    refetch interval is an option used to automatically refresh data at a specified interval. it allows us to keep our data fresh without requiring aual interention from the user.
*/

const fetchTodo = async (id: number) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch todo");
  }
  return await res.json();
};
export default function RefetchInterval() {
  const [currentId, setCurrentId] = useState(1);

  const { data, error, isLoading } = useQuery({
    queryKey: ["todo", currentId],
    queryFn: () => fetchTodo(currentId),
    refetchInterval: 5000, //refetch data every 3 seconds
  });

  useEffect(() => {

    //updating id every 5 seconds and using refetch interval to fetch new data with new id 
    const interval = setInterval(() => {
      setCurrentId((prevId) => (prevId < 200 ? prevId + 1 : 1));
    }, 5000);

    //cleaup interval
    return () => {
      clearInterval(interval);
    };
  }, []);

  if (isLoading) return <div>Loading...</div>;
  if (error instanceof Error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Todo </h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
      <button
        onClick={() => setCurrentId((prev) => (prev < 200 ? prev + 1 : 1))}
      >
        Next Todo
      </button>
    </div>
  );
}
