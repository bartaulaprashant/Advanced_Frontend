import React from 'react'
import WithoutTanstackQuery from './components/WIthoutTanstackQuery'
import WithTanstackQuery from './components/WithTanstackQuery'
import Deduplication from './components/Deduplication'
import StaleTime from './components/StaleTime'
import RefetchInterval from './components/RefetchInterval'
import MultipleQueries from './components/MultipleQueries'
import MutationHook from './components/MutationHook'
import Pagination from './components/Pagination'


//TANSTACK QUERY 
/*
  Tanstack query is a powerful data-fetching library or server-state management library for React applications that simplifies the process of fetching, caching, and synchronizing server state with the UI. It provides a set of hooks and utilities to manage asynchronous data operations efficiently.

  in default cases 
  const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  setLoading(true);
  fetch("/api/users")
    .then(res => res.json())
    .then(data => setUsers(data))
    .catch(err => setError(err))
    .finally(() => setLoading(false));
}, []);
  Here, we have to manage loading, error, and data states manually, which can lead to boilerplate code and potential bugs, race conditions, pagination, refetching etc.. 

  what tanstack query does is it fetches, caches, keeps it in sync with server and updates Ui automatically without having to manage state manually 
*/
export default function App() {
  return (
    <div>
      {/* <WithoutTanstackQuery/> */}
      {/* <WithTanstackQuery/> */}

      {/* here if we rander 2 deduplication component at same time then only one request will be sent and both will get same random number because tanstack query will deduplicate it automatically */}
      {/* <Deduplication/> */}
      {/* <Deduplication/> */}

      {/* <StaleTime/> */}

      {/* <RefetchInterval/> */}

      {/* <MultipleQueries/> */}

      {/* <MutationHook/> */}

      <Pagination/>
      
    </div>
  )
}
