import { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import useGridStore from "./store";

const CELL_SIZE = 10;
const GRID_WIDTH = 50;
const GRID_HEIGHT = 50;
const CANVAS_WIDTH = GRID_WIDTH * CELL_SIZE;
const CANVAS_HEIGHT = GRID_HEIGHT * CELL_SIZE;

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const grid = useGridStore((state) => state.grid);
  const setColor = useGridStore((state) => state.setColor);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    for (let y = 0; y < GRID_HEIGHT; y++) {
      for (let x = 0; x < GRID_WIDTH; x++) {
        ctx.fillStyle = grid[y][x];
        ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
      }
    }

    for (let i = 0; i <= GRID_WIDTH; i++) {
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, CANVAS_HEIGHT);
    }
    for (let i = 0; i <= GRID_HEIGHT; i++) {
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(CANVAS_WIDTH, i * CELL_SIZE);
    }

    ctx.strokeStyle = "#ccc";
    ctx.stroke();
  }, [grid]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / CELL_SIZE);
    const y = Math.floor((e.clientY - rect.top) / CELL_SIZE);
    setColor(x, y, "#000000"); // Change this to a color picker later
  };

  const exportAsPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "pixel-art.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">Minecraft Pixel Art Converter</h1>
      <div className="border-2 border-gray-300 rounded-lg shadow-lg">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="cursor-pointer"
          onClick={handleCanvasClick}
        ></canvas>
      </div>
      <div className="mt-4">
        <Button onClick={exportAsPNG}>Export as PNG</Button>
      </div>
    </div>
  );
}

export default App;
