import { useState } from "react";
import './Counter.css'

function Counter({step = 1}){
    const [count, setCount] = useState(0)
    return(
        <div className="card">
            
            <button onClick={() => setCount(count + step)}>{step}</button>
            <p>
                Value: {count}
            </p>
        </div>
    )
}

export default Counter;