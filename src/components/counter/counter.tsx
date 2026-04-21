/**
 * External dependencies
 */
import { useCounter } from "@/hooks/useCounter";

/**
 * Internal dependencies
 */
import CounterControls from "@/components/counter/counter-controls";

function Counter() {
    const counter = useCounter(); 

    return (
        <div className="counter">
            <div className="counter__box">
                <div className="counter__box-head">
                    <h2>{counter.count}</h2>
                </div>   

                <div className="counter__box-body"><p>Current Count</p></div>
            </div>
            

            <div className="counter__body">
                <CounterControls {...counter}  />
            </div>

            <div className="counter__footer">
                <p>Auto Count Active: {counter.autoTime}s</p>
            </div>
        </div>
    )
};

export default Counter;