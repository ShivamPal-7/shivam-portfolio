import { useCallback, useEffect, useRef, useState } from 'react';

const COUNT = 24;
const TICK_MS = 18;

function shuffledValues() {
  const values = Array.from({ length: COUNT }, (_, i) => i + 1);
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

// Records every swap of an insertion sort so the page can replay them one by one.
function insertionSortSteps(start) {
  const a = [...start];
  let swaps = 0;
  const steps = [{ values: [...a], active: -1, sortedCount: 1, swaps }];

  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0 && a[j - 1] > a[j]) {
      [a[j - 1], a[j]] = [a[j], a[j - 1]];
      j--;
      swaps++;
      steps.push({ values: [...a], active: j, sortedCount: i + 1, swaps });
    }
    steps.push({ values: [...a], active: -1, sortedCount: i + 1, swaps });
  }
  return steps;
}

export default function SortingBars() {
  const [frame, setFrame] = useState({ values: shuffledValues(), active: -1, sortedCount: 0, swaps: 0 });
  const [running, setRunning] = useState(false);
  const timer = useRef(null);

  const run = useCallback(() => {
    clearInterval(timer.current);
    const steps = insertionSortSteps(shuffledValues());
    const last = { ...steps[steps.length - 1], sortedCount: COUNT };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFrame(last);
      setRunning(false);
      return;
    }

    let index = 0;
    setFrame(steps[0]);
    setRunning(true);
    timer.current = setInterval(() => {
      index += 1;
      if (index >= steps.length) {
        clearInterval(timer.current);
        setFrame(last);
        setRunning(false);
        return;
      }
      setFrame(steps[index]);
    }, TICK_MS);
  }, []);

  useEffect(() => {
    run();
    return () => clearInterval(timer.current);
  }, [run]);

  return (
    <figure className="sorter">
      <div className="sorter__head">
        <span className="sorter__title">Insertion sort, live</span>
        <span className="sorter__count">{frame.swaps} swaps</span>
      </div>

      <div className="sorter__bars" aria-hidden="true">
        {frame.values.map((value, i) => {
          let state = 'rest';
          if (i === frame.active) state = 'active';
          else if (i < frame.sortedCount) state = 'sorted';
          return <span key={i} className={`bar bar--${state}`} style={{ height: `${(value / COUNT) * 100}%` }} />;
        })}
      </div>

      <figcaption className="sorter__foot">
        <span>From my Algorithm Visualizer project.</span>
        <button type="button" className="link-button" onClick={run} disabled={running}>
          {running ? 'Sorting...' : 'Shuffle again'}
        </button>
      </figcaption>
    </figure>
  );
}
