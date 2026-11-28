import { useState } from "react"
import { useQuery } from "@tanstack/react-query"

const fetchData=async(page=1, limit=10)=>{
    const res=await fetch(`https://jsonplaceholder.typicode.com/todos?_page=${page}&_limit=${limit}`)
    return res.json();
}


export default function Pagination() {
    const [currentPage, setCurrentPage] = useState(1)
    const pageSize=10;

    const {data, error, isLoading}=useQuery({
        queryKey: ['todos', currentPage],
        queryFn: () => fetchData(currentPage, pageSize),
    })
  
    if(isLoading) return <div>Loading...</div>
    if(error) return <div>Error fetching data</div>

    return (
        <div>
            <h1>Paginated Todos</h1>
            {data.map((todo: any) => (
                <p key={todo.id}>{todo.title}</p>
            ))}
            <div>
                <button className="px-4 py-2 bg-black text-white cursor-pointer" onClick={() => setCurrentPage((prevPage) => prevPage - 1)} disabled={currentPage === 1}>Previous</button>
                <button className="ml-5 px-4 py-2 bg-black text-white cursor-pointer" onClick={() => setCurrentPage((prevPage) => prevPage + 1)} disabled={data.length < pageSize}>Next</button>
            </div>
        </div>
    )
}
