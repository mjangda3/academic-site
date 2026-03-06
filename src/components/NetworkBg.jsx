import { useRef, useEffect, useCallback } from "react";
import styles from "./NetworkBg.module.css";

const baseNodes = [
  { x: 3, y: 5 }, { x: 12, y: 2 }, { x: 24, y: 8 }, { x: 38, y: 3 },
  { x: 50, y: 6 }, { x: 63, y: 2 }, { x: 75, y: 7 }, { x: 88, y: 4 },
  { x: 97, y: 9 }, { x: 7, y: 16 }, { x: 18, y: 19 }, { x: 33, y: 14 },
  { x: 45, y: 18 }, { x: 58, y: 13 }, { x: 71, y: 17 }, { x: 82, y: 12 },
  { x: 93, y: 18 }, { x: 5, y: 27 }, { x: 15, y: 30 }, { x: 28, y: 25 },
  { x: 40, y: 29 }, { x: 55, y: 24 }, { x: 66, y: 28 }, { x: 78, y: 23 },
  { x: 90, y: 27 }, { x: 10, y: 38 }, { x: 22, y: 35 }, { x: 36, y: 39 },
  { x: 48, y: 34 }, { x: 60, y: 37 }, { x: 73, y: 33 }, { x: 85, y: 38 },
  { x: 96, y: 35 }, { x: 4, y: 46 }, { x: 17, y: 44 }, { x: 30, y: 48 },
  { x: 42, y: 43 }, { x: 56, y: 47 }, { x: 68, y: 42 }, { x: 80, y: 46 },
  { x: 92, y: 44 }, { x: 8, y: 55 }, { x: 20, y: 58 }, { x: 34, y: 53 },
  { x: 47, y: 57 }, { x: 61, y: 52 }, { x: 74, y: 56 }, { x: 86, y: 53 },
  { x: 95, y: 58 }, { x: 3, y: 65 }, { x: 14, y: 68 }, { x: 27, y: 63 },
  { x: 39, y: 67 }, { x: 53, y: 62 }, { x: 65, y: 66 }, { x: 77, y: 61 },
  { x: 89, y: 65 }, { x: 98, y: 68 }, { x: 6, y: 76 }, { x: 19, y: 73 },
  { x: 32, y: 77 }, { x: 44, y: 72 }, { x: 57, y: 76 }, { x: 70, y: 71 },
  { x: 83, y: 75 }, { x: 94, y: 73 }, { x: 11, y: 84 }, { x: 25, y: 87 },
  { x: 37, y: 82 }, { x: 50, y: 86 }, { x: 62, y: 83 }, { x: 76, y: 88 },
  { x: 87, y: 84 }, { x: 96, y: 87 }, { x: 4, y: 93 }, { x: 16, y: 96 },
  { x: 29, y: 92 }, { x: 43, y: 95 }, { x: 55, y: 91 }, { x: 69, y: 94 },
  { x: 81, y: 92 }, { x: 91, y: 96 },
];

const edges = [
  [0, 2], [2, 4], [5, 7], [6, 8],
  [9, 11], [12, 14], [15, 16],
  [17, 19], [21, 23], [23, 24],
  [25, 27], [28, 30], [31, 32],
  [33, 35], [36, 38], [39, 40],
  [41, 43], [44, 46], [47, 48],
  [49, 51], [53, 55], [56, 57],
  [58, 60], [61, 63], [64, 65],
  [66, 68], [69, 71], [72, 73],
  [74, 76], [78, 80],
  [0, 9], [9, 17], [17, 25], [25, 33], [33, 41],
  [41, 49], [49, 58], [58, 66], [66, 74],
  [8, 16], [16, 24], [24, 32], [32, 40], [40, 48],
  [48, 57], [57, 65], [65, 73], [73, 81],
  [0, 10], [9, 19], [17, 26], [25, 34], [33, 42],
  [41, 50], [49, 59], [58, 67], [66, 75],
  [8, 15], [16, 23], [24, 31], [32, 39], [40, 47],
  [48, 56], [57, 64], [65, 72], [73, 80],
  [1, 12], [3, 14], [6, 16],
  [10, 21], [13, 23],
  [19, 29], [22, 31],
  [26, 37], [30, 40],
  [34, 44], [38, 48],
  [42, 53], [46, 56],
  [51, 62], [55, 65],
  [59, 70], [63, 73],
  [67, 78], [71, 81],
  [2, 9], [4, 12], [7, 15],
  [12, 20], [15, 22],
  [20, 27], [23, 30],
  [28, 35], [31, 39],
  [36, 43], [39, 47],
  [44, 52], [47, 55],
  [53, 60], [56, 64],
  [60, 68], [64, 72],
  [69, 76], [72, 80],
  [0, 18], [5, 21], [8, 24],
  [11, 28], [16, 32],
  [19, 36], [24, 40],
  [27, 45], [32, 48],
  [35, 54], [40, 57],
  [43, 63], [48, 65],
  [51, 69], [57, 73],
  [60, 79], [65, 81],
];

// Each node gets unique drift parameters
const driftParams = baseNodes.map((_, i) => ({
  freqX: 0.15 + (((i * 7 + 3) % 11) / 11) * 0.25,
  freqY: 0.12 + (((i * 5 + 2) % 9) / 9) * 0.2,
  ampX: 0.3 + ((i * 3) % 7) * 0.08,
  ampY: 0.3 + ((i * 4) % 6) * 0.08,
  phaseX: ((i * 13) % 17) / 17 * Math.PI * 2,
  phaseY: ((i * 11) % 19) / 19 * Math.PI * 2,
}));

export function NetworkBg() {
  const svgRef = useRef(null);
  const rafRef = useRef(null);

  const animate = useCallback((time) => {
    const svg = svgRef.current;
    if (!svg) return;

    const t = time * 0.001; // seconds
    const lines = svg.querySelectorAll("line");
    const circles = svg.querySelectorAll("circle");

    // Compute current positions
    const pos = baseNodes.map((n, i) => {
      const p = driftParams[i];
      return {
        x: n.x + Math.sin(t * p.freqX + p.phaseX) * p.ampX,
        y: n.y + Math.cos(t * p.freqY + p.phaseY) * p.ampY,
      };
    });

    // Update circles
    for (let i = 0; i < circles.length; i++) {
      circles[i].setAttribute("cx", pos[i].x);
      circles[i].setAttribute("cy", pos[i].y);

      // Pulse opacity
      const pulse = 0.03 + 0.04 * (0.5 + 0.5 * Math.sin(t * (0.3 + (i % 5) * 0.08) + i));
      circles[i].setAttribute("opacity", pulse);
    }

    // Update lines
    for (let i = 0; i < lines.length; i++) {
      const [a, b] = edges[i];
      lines[i].setAttribute("x1", pos[a].x);
      lines[i].setAttribute("y1", pos[a].y);
      lines[i].setAttribute("x2", pos[b].x);
      lines[i].setAttribute("y2", pos[b].y);

      const pulse = 0.02 + 0.03 * (0.5 + 0.5 * Math.sin(t * (0.2 + (i % 7) * 0.05) + i * 0.5));
      lines[i].setAttribute("opacity", pulse);
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate]);

  return (
    <svg
      ref={svgRef}
      className={styles.bg}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => (
        <line
          key={`e${i}`}
          x1={baseNodes[a].x}
          y1={baseNodes[a].y}
          x2={baseNodes[b].x}
          y2={baseNodes[b].y}
          stroke="var(--accent)"
          strokeWidth="0.08"
          opacity="0.04"
        />
      ))}
      {baseNodes.map((n, i) => (
        <circle
          key={`n${i}`}
          cx={n.x}
          cy={n.y}
          r="0.2"
          fill="var(--accent)"
          opacity="0.06"
        />
      ))}
    </svg>
  );
}
