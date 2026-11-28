import { useQuery } from '@tanstack/react-query'
import axios from 'axios';

const fetchData= async ()=>{
   const  res= await fetch('https://jsonplaceholder.typicode.com/todos')
    if(!res.ok){
        throw new Error('Failed to fetch data')
    }
    return await res.json();
}

// with axios 
// const fetchData= async ()=>{
//     const res=await axios.get('https://jsonplaceholder.typicode.com/todos')
//     return await res.data;
// }
export default function WithTanstackQuery() {

    //query key is unique identifier for each query in tanstack query and query fn is function which fetches the data from server. useQuery hook returns an object containing data, error, isLoading, isError etc.. in other words it manages the state internally and provides us the data directly
    const {data, error, isLoading}= useQuery({queryKey:["todo"], queryFn:fetchData })

    if (isLoading){
        return <p>Loading...</p>
    }

    if (error){
        return <p style={{color:"red"}}>Error: {(error as Error).message}</p>
    }
    if (data){
        return (
            <div>
                {data.map((todo: any) => (
                    <p key={todo.id}>{todo.title}</p>
                ))}
            </div>
        )
    }
 
}
