import { useState } from "react";

export default function MyButtonUseState() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    return(
        <button onClick={handleClick} className="shadow p-3 rounded-2xl m-3">
            Clicked {count} times
        </button>
    );
}

