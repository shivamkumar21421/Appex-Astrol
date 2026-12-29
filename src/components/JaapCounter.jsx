import { useState } from "react";
import { Plus, Minus, RotateCcw } from "lucide-react";
import "./JaapCounter.css";

const targetOptions = [11, 21, 54, 108];
const chantOptions = [
  "Om",
  "Om Namah Shivaya",
  "Gayatri Mantra",
  "Silent Practice",
];

function JaapCounter() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(108);
  const [rounds, setRounds] = useState(0);
  const [selectedChant, setSelectedChant] = useState("Om");

  // Calculate ring fill percentage for the circular progress border
  const progressPercent = Math.min((count / target) * 100, 100);

  function handleIncrement() {
    if (count + 1 >= target) {
      setRounds((prev) => prev + 1);
      setCount(0);
    } else {
      setCount((prev) => prev + 1);
    }
  }

  function handleDecrement() {
    if (count > 0) {
      setCount((prev) => prev - 1);
    }
  }

  function handleReset() {
    setCount(0);
    setRounds(0);
  }

  function handleTargetChange(newTarget) {
    setTarget(newTarget);
    setCount(0);
  }

  return (
    <section className="jaap-section" id="jaap">
      <div className="jaap-heading">
        <p className="jaap-subtitle">DAILY PRACTICE</p>
        <h2>
          Daily <span>Jaap Counter</span>
        </h2>
        <p className="jaap-description">
          A quiet, simple counter to keep track of your daily chanting or
          breathing repetitions.
        </p>
      </div>

      <div className="jaap-card">
        {/* Optional Chant Selection */}
        <div className="jaap-controls-group">
          <span className="jaap-label">Focus Chant</span>
          <div className="jaap-pills">
            {chantOptions.map((chant) => (
              <button
                type="button"
                key={chant}
                className={`jaap-pill ${selectedChant === chant ? "active" : ""}`}
                onClick={() => setSelectedChant(chant)}
              >
                {chant}
              </button>
            ))}
          </div>
        </div>

        {/* Circular Progress Counter */}
        <div
          className="jaap-ring"
          style={{
            background: `conic-gradient(#c17a24 ${progressPercent}%, #eadfcf ${progressPercent}%)`,
          }}
        >
          <div className="jaap-ring-inner">
            <span className="jaap-chant-display">{selectedChant}</span>
            <strong className="jaap-number">{count}</strong>
            <span className="jaap-target-text">of {target}</span>
          </div>
        </div>

        {/* Main Counter Buttons */}
        <div className="jaap-buttons">
          <button
            type="button"
            className="jaap-secondary-btn"
            onClick={handleDecrement}
            disabled={count === 0}
            aria-label="Subtract 1"
          >
            <Minus size={18} /> -1
          </button>

          <button
            type="button"
            className="jaap-primary-btn"
            onClick={handleIncrement}
          >
            <Plus size={20} /> +1 Count
          </button>

          <button
            type="button"
            className="jaap-secondary-btn"
            onClick={handleReset}
            aria-label="Reset counter"
          >
            <RotateCcw size={17} /> Reset
          </button>
        </div>

        {/* Target & Completed Rounds */}
        <div className="jaap-footer">
          <div className="jaap-target-selector">
            <span className="jaap-label">Beads per round:</span>
            {targetOptions.map((option) => (
              <button
                type="button"
                key={option}
                className={`jaap-num-btn ${target === option ? "active" : ""}`}
                onClick={() => handleTargetChange(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="jaap-rounds">
            Completed Rounds: <strong>{rounds}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JaapCounter;
