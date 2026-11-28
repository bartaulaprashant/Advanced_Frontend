import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
/*
    usemutation hook is used to handle mutative operations operations that create update or delete data on a backend or remote server.Unlike useQuery which is used for fetching and caching data use mutation is specifically designed for actions that change data
 */

interface Todo {
  id?: number;
  title: string;
  completed: boolean;
}

const postTodo = async (newTodo: Todo) => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newTodo),
  });
  return res.json();
};

export default function MutationHook() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");

  const { mutate, error, status } = useMutation<Todo, Error, Todo>({
    mutationFn: postTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: (error) => {
      console.error("Error adding todo:", error);
    }
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (title.trim() === "") {
      return;
    }

    //mutate our data and send data
    mutate({ title, completed: false });
    setTitle("");
  };
  return (
    <div>
      <h1>Create todo </h1>
      <form onSubmit={(e) => handleSubmit(e)}>
        <input
          type="text"
          className="border mr-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          type="submit"
          className="px-4 py-2 bg-black text-white rounded-md"
        >
          {status === "pending" ? "Adding..." : "Add Todo"}
        </button>
        {error && <p className="text-red-500 mt-2">{error.message}</p>}
        {status==="success" && (<p className="text-green-500 mt-2">Todo added successfully!</p>
        )}
      </form>
    </div>
  );
}
