import incomplete_task from "./assets/hero.png"
import { useState } from "react";
import { useEffect } from "react";
import Button from "./Button";

function Card ({task, desc, deadline, onDelete, onEdit}) { 
    const [now, setNow] = useState(new Date());
    const today = now;
    const due = new Date (deadline); 
    const secs = Math.floor((due-today)/1000);
    const days = Math.floor (secs/(24*3600));
    const hours = Math.floor ((secs)%(24*3600)/3600);
    const mins = Math.floor ((secs)%(3600)/60);
    const rsecs = Math.floor ((secs)%(60));

    useEffect(() => {
        const interval = setInterval(() => {
        setNow(new Date());
        }, 1000);

        return () => clearInterval(interval); 
    }, []);
    return ( 
        <div className="Card">
            <h1>{task}</h1>
            <p>{desc}</p> 
            <p className={secs <= 0 ? "overdue" : "time"}>
                {secs > 0 ? `${days}d ${hours}h ${mins}m ${rsecs}s left`: "Overdue"}
            </p>
            <Button id="Card-Del" text="Delete" func={onDelete} />
            <Button id="Card-Edit" text="Edit" func={onEdit} />
        </div>
        ) 
}

export default Card ; 