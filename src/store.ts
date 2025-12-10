import { create } from 'zustand';

const GRID_WIDTH = 50;
const GRID_HEIGHT = 50;

type GridState = {
  grid: string[][];
  setColor: (x: number, y: number, color: string) => void;
};

const useGridStore = create<GridState>((set) => ({
  grid: Array(GRID_HEIGHT).fill(null).map(() => Array(GRID_WIDTH).fill('#ffffff')),
  setColor: (x, y, color) => {
    set((state) => {
      const newGrid = state.grid.map((row) => row.slice());
      newGrid[y][x] = color;
      return { grid: newGrid };
    });
  },
}));

export default useGridStore;
