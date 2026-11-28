import { useState, useTransition } from "react";

//useTransition is a React hook that lets you mark state updates as non-urgent. It helps React keep the UI responsive by deferring slower state updates and showing loading indicators during transitions.Filter or sort a large list., Navigate between views/pages., Load heavy UI content that shouldn't block interaction.

export const UseTransitionExample=()=>{
    return (
        <div>
            <FilterList/>
        </div>
    )
}
function FilterList() {
  const [input, setInput] = useState('');
  const [list, setList] = useState([]);
  const [isPending, startTransition] = useTransition();

  const bigList = Array.from({ length: 5000 }, (_, i) => `Item ${i + 1}`);

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);

    // Non-urgent update inside startTransition
    startTransition(() => {
      const filtered = bigList.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase())
      );
      setList(filtered);
    });
  };

  return (
    <div className="p-4">
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Filter list..."
      />
      {isPending && <p>Loading...</p>}
      <ul>
        {list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}