import {useEffect, useState} from 'react'
import {useNavigate} from "react-router-dom"

export default function Countdown() { 
    const [count, setCount] = useState(5);
    const navigate = useNavigate(); 

    useEffect(() => {
        if(count > 0) {
            const timer = setTimeout(() => {
                setCount(count - 1);
            }, 1000);
            return() => clearTimeout(timer);
        } else { 
            navigate('/increment');
        }
    }, [count, navigate]);
    return(
        <div>
            <h1>Countdown Homepage</h1>
            <p>
                Redirecting in {count} seconds
            </p>
        </div>
    )
}