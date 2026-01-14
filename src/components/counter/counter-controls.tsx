import { useCounter } from "@/hooks/useCounter";

type CounterControlsProps = {
  auto: boolean;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  toggleAuto: () => void;
};

export default function CounterControls({ auto, increment, decrement, reset, toggleAuto }: CounterControlsProps) {

    return (
        <div className="controls">
            <button onClick={increment}>+ Increment</button>
            <button onClick={decrement}>- Decrement</button>
            <button onClick={reset}>⟳ Reset</button>
            <button onClick={toggleAuto}>{auto ? 'Stop Auto' : 'Start Auto'}</button>
        </div>
    )
}