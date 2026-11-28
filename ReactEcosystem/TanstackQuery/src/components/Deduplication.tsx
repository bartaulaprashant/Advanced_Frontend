import React from "react";
import { useQuery } from "@tanstack/react-query";

/*
    Deduplication means that if we try to fetch the same data multiple times at once, it will only send one request instead of many. Deduplication helps avoid asking for the same data over and over again. 

    function Profile() {
  useQuery({ queryKey: ['user'], queryFn: fetchUser })
  return <UserInfo />
}

function UserInfo() {
  useQuery({ queryKey: ['user'], queryFn: fetchUser })
  return <Avatar />
}

here without deduplication enabled, two separate requests would be sent to fetch the user data when both Profile and UserInfo components mount.But with deduplication, only one request is sent, and both components receive the same data when it arrives.

deduplication in TanStack Query happens automatically ✅
You do nothing extra for it.If two (or more) queries have the same queryKey, TanStack Query automatically deduplicates them. Here qhat happens is if this component is rendered in other different parent components at the same time then same random number will be shown instead of different random numbers because only one request is sent and the result is shared among all the components that requested it. In other words if we use same key when quering data then tanstack query will deduplicate it automatically
*/

const getRandomNumber = async () => {
    return Promise.resolve(Math.random())
};

export default function Deduplication() {
  const { data } = useQuery({
    queryKey: ["randomNumber"],
    queryFn: getRandomNumber,
  });
  return <div>Random number is : {data}</div>;
}
