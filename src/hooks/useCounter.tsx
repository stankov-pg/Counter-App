
import { useState, useCallback, useEffect } from "react";

export function useCounter(initialValue: number = 0) {
    const [count, setCount] = useState(initialValue);
    const [auto, setAuto] = useState(false);
    const [autoTime, setAutoTime] = useState(0);

    const increment = useCallback(() => setCount((count) => count + 1), []);

    const decrement = useCallback(() => setCount((count) => count - 1), []);

    const reset = useCallback(() => {
        setCount(initialValue);
        setAutoTime(0);
        setAuto(false);
    }, [initialValue]);

    const toggleAuto = useCallback(() => {
        setAuto(auto => !auto);
    }, []);

    useEffect(() => {
        if(!auto) return;

        const interval = setInterval(() => {
            setCount(count => count + 1);
            setAutoTime(autoTime => autoTime + 1)
        }, 1000);

        return () => clearInterval(interval);
    }, [auto]);

    return { count, autoTime, auto, increment, decrement, reset, toggleAuto };
}