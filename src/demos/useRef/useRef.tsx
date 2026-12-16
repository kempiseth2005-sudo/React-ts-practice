import { useRef, useState } from "react";

export default function UseRefDemo() {
    const [start, setStart] = useState<number | null>(null);
    const [now, setNow] = useState<number | null>(null);
    const intervalRef = useRef<number | undefined>(undefined);
    const clickRef = useRef(0);

    function handleStartTime() {
        setStart(Date.now());
        setNow(Date.now());

        clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            setNow(Date.now());
        }, 10);
    }

    function handleStopTime() {
        clearInterval(intervalRef.current);
    }

    let secondsPassed = 0;
    if (start !== null && now !== null) {
        secondsPassed = (now - start) / 1000;
    }

    function handleClick() {
        clickRef.current = clickRef.current + 1;
        alert("Button clicked " + clickRef.current + " times");
    }

    return (
        <div>

            <h2>Click counter (ref only, no re-render)</h2>
            <button onClick={handleClick}>Click me</button>

            <div>
                <h3>Start Time: {secondsPassed}</h3>
                <button onClick={handleStartTime}>Start</button>
                <button onClick={handleStopTime}>Stop</button>
            </div>
        </div>
    );
}
