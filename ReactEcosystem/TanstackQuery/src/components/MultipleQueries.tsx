import { useState, useEffect } from "react";
import { useQueries } from "@tanstack/react-query";
/*
    usequries is a hook that allows us to execute multiple quries in parallel and manage their results in a unified way. this is useful when you need to fetch data from mulitple sources or endpoints in a single component but want to handle each qery state seperately 


*/

export default function MultipleQueries() {

    const [currentTodoId, setCurrentTodoId] = useState(1);
    const [currentPostId, setCurrentPostId] = useState(1);

    const results= useQueries({
        queries:[
            {
                queryKey: ['todo', currentTodoId],
                queryFn: async () => {
                    const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${currentTodoId}`);
                    return await res.json();
                }
            },
            {
                queryKey: ['post', currentPostId],
                queryFn: async () => {
                    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${currentPostId}`);
                    return await res.json();
                }
            }
        ]
    })

        //this is array destructuring to get individual query results. we use {} in case of object destructuring like with useQuery hook
    const [todosQuery, postsQuery] = results;

    const todosData= todosQuery.data;
    const postsData= postsQuery.data;

  if(todosQuery.isLoading || postsQuery.isLoading){
    return <div>Loading...</div>
  }
    if(todosQuery.isError || postsQuery.isError){
    return <div>Error loading data</div>
  }

    return (
        <div>
            <h1>Todo </h1>
            <pre>{JSON.stringify(todosData, null, 2)}</pre>
            <h1>Post </h1>
            <pre>{JSON.stringify(postsData, null, 2)}</pre>
            <button onClick={() => setCurrentTodoId(currentTodoId + 1)}>Next Todo</button>
            <button onClick={() => setCurrentPostId(currentPostId + 1)}>Next Post</button>
        </div>
    )
}
