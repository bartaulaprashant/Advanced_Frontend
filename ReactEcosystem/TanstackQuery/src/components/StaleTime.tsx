import { useQuery } from "@tanstack/react-query";

/*

    In tanstack query caching also happens automatically and is controlled by 2 timers, stale time and cache time. In earlier times there were no caching in frontend applications but now its very important to cache data to improve performance and reduce load on server.

    Here we will discuss about stale time
    In TanStack Query (React Query), stale time is all about how “fresh” your data is considered after you fetch it from the server.

    In TanStack Query terms:

When you fetch data, it’s considered fresh for the duration of staleTime.

While data is fresh, React Query won’t automatically refetch it when your component mounts or when you revisit the page.

Once staleTime passes, your data becomes stale, meaning React Query might fetch fresh data again next time it’s needed.


    By default, staleTime is set to 0 milliseconds, meaning data becomes stale immediately after fetching. You can customize staleTime based on how often your data changes and how fresh you want it to be.
While the data is fresh (within staleTime):

so you mean before stale time any number of rerenders or api calls wont send request to the server?
Exactly! 🎯
Rerenders of your component do NOT trigger a new network request.

Other components using the same query also get the cached data instantly, without hitting the server.

scenarios to use stale time 
1. Data that rarely changes

Example: Countries list, product categories, static configuration.

Use a long stale time (minutes or even hours).

Reason: No need to refetch frequently; saves unnecessary network calls.

2. Data that changes frequently

Example: Stock prices, live scores, social media feed.

Use a short or zero stale time.

Reason: You want the user to see the latest data almost immediately.

3. Improving perceived performance

Scenario: You fetch user profile data.

Set a stale time so that when the user navigates back and forth, the data is instant (from cache) instead of showing a loading state every time.

4. Reducing server load

If many users hit the same API, a longer stale time prevents repeated calls.

Example: News website homepage that updates every hour—cache the data for 5–10 minutes to reduce requests.

5. Optimistic UI / background updates

Scenario: You show cached data immediately, but refetch in the background if stale.

This gives a fast UI while still keeping data reasonably up-to-date.
*/

const fetchData = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return await res.json();
};
export default function StaleTime() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["todo"],
    queryFn: fetchData,
    staleTime: 5000,//after 5 seconds data will become stale and next time when we will mount component it will fetch new fresh data from server
  });
  if (isLoading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p style={{ color: "red" }}>Error: {(error as Error).message}</p>;
  }
  if (data) {
    return (
      <div>
        {data.map((todo: any) => (
          <p key={todo.id}>{todo.title}</p>
        ))}
      </div>
    );
  }
}
