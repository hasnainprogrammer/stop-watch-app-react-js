import { useEffect, useState, useRef } from "react";

function Stopwatch() {
    const [isRunning, setIsRunning] = useState(false);
    const [time, setTime] = useState(0);
    const startRef = useRef(null);

    useEffect(() => {
        if (!isRunning) return;

        startRef.current = Date.now() - time;

        const interval = setInterval(() => {
            setTime(Date.now() - startRef.current);
        }, 10);

        return () => clearInterval(interval);
    }, [isRunning]);

    const handleStart = () => setIsRunning(true);
    const handleStop = () => setIsRunning(false);
    const handleReset = () => {
        setIsRunning(false);
        setTime(0);
    };

    const seconds = Math.floor(time / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    return (
        <div className="container">
            <div className="stopwatch-card">
                <h1 className="title">⏱ Stopwatch</h1>

                <div className="time-display">
                    <span className="seconds">{seconds}</span>
                    <span className="colon">:</span>
                    <span className="milliseconds">{milliseconds}</span>
                </div>

                <div className="buttons">
                    <button
                        className={`btn primary ${isRunning ? "stop" : "start"}`}
                        onClick={isRunning ? handleStop : handleStart}
                    >
                        {isRunning ? "Stop" : "Start"}
                    </button>

                    <button className="btn secondary" onClick={handleReset}>
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Stopwatch;