import { useEffect, useRef, useState } from "react";

const n = 9;

const generateGrid = (n) => {
  return Array.from({ length: n }, () => Array.from({ length: n }, () => ""));
};

const generateArrayOfSet = (n) => {
  return Array.from({ length: n }, () => new Set());
};

const getSubGridIndex = (rowIdx, colIdx) => {
  return Math.floor(rowIdx / 3) * 3 + Math.floor(colIdx / 3);
};

const generateRowOrColIndexForSudoku = () => {
  return Math.floor(Math.random() * 9);
};

export default function SudokuComp() {
  const [gameGrid, setGameGrid] = useState(() => generateGrid(n));
  const memo = useRef({});

  const handlePlayerInput = (e, rowIdx, colIdx) => {
    const num = Number(e.target.value);
    if (!num || num < 1 || num > 9) {
      return;
    }
    const safeToPlace = checkIfSafeToPlace(num, rowIdx, colIdx);
    if (!safeToPlace) {
      alert("Not a Valid Move");
      return;
    }
    const subGridIdx = getSubGridIndex(rowIdx, colIdx);
    memo.current.rowArrOfSets[rowIdx].add(num);
    memo.current.colArrOfSets[colIdx].add(num);
    memo.current.subGridArrOfSet[subGridIdx].add(num);
    setGameGrid((prevGrid) => {
      const grid = prevGrid.map((row) => [...row]);
      grid[rowIdx][colIdx] = num;
      return grid;
    });
  };

  const checkIfSafeToPlace = (num, rowIdx, colIdx) => {
    const subGridIdx = getSubGridIndex(rowIdx, colIdx);
    if (
      memo.current.rowArrOfSets[rowIdx].has(num) ||
      memo.current.colArrOfSets[colIdx].has(num) ||
      memo.current.subGridArrOfSet[subGridIdx].has(num)
    ) {
      return false;
    }
    return true;
  };

  const placeNumber = (sudoku, num, rowIdx, colIdx) => {
    const subGridIdx = getSubGridIndex(rowIdx, colIdx);
    memo.current.rowArrOfSets[rowIdx].add(num);
    memo.current.colArrOfSets[colIdx].add(num);
    memo.current.subGridArrOfSet[subGridIdx].add(num);
    sudoku[rowIdx][colIdx] = num;
  };

  const removeNumber = (sudoku, num, rowIdx, colIdx) => {
    const subGridIdx = getSubGridIndex(rowIdx, colIdx);
    memo.current.rowArrOfSets[rowIdx].delete(num);
    memo.current.colArrOfSets[colIdx].delete(num);
    memo.current.subGridArrOfSet[subGridIdx].delete(num);
    sudoku[rowIdx][colIdx] = "";
  };

  const removeRandomNumFromSudoku = (sudoku, m) => {
    for (let i = 0; i < m; i++) {
      const rowIdx = generateRowOrColIndexForSudoku();
      const colIdx = generateRowOrColIndexForSudoku();
      removeNumber(sudoku, sudoku[rowIdx][colIdx], rowIdx, colIdx);
    }
  };

  useEffect(() => {
    const sudoku = gameGrid.map((row) => row.map((cell) => cell));
    memo.current = {
      rowArrOfSets: generateArrayOfSet(n),
      colArrOfSets: generateArrayOfSet(n),
      subGridArrOfSet: generateArrayOfSet(n),
    };
    const sudokuSolver = (sudoku, rowIdx, colIdx) => {
      if (rowIdx == n) {
        return true;
      }
      for (let num = 1; num < 10; num++) {
        const isSafeToPlace = checkIfSafeToPlace(num, rowIdx, colIdx);
        if (isSafeToPlace) {
          //place the number
          placeNumber(sudoku, num, rowIdx, colIdx);
          let newRowIdx = rowIdx;
          let newColIdx = colIdx + 1;
          if (newColIdx == n) {
            newColIdx = 0;
            newRowIdx = rowIdx + 1;
          }
          const result = sudokuSolver(sudoku, newRowIdx, newColIdx);
          if (result) return true; //early exit;
          //remove the number
          removeNumber(sudoku, num, rowIdx, colIdx);
        }
      }
      return false;
    };
    sudokuSolver(sudoku, 0, 0);
    removeRandomNumFromSudoku(sudoku, 15);
    setGameGrid(sudoku);
  }, []);
  return (
    <div className="gameWrapper">
      {gameGrid.map((row, rowIdx) => {
        return (
          <div className="row" key={rowIdx}>
            {row.map((cell, colIdx) => {
              return (
                <input
                  key={`${rowIdx}-${colIdx}`}
                  maxLength={1}
                  value={cell}
                  className="cell"
                  onChange={(e) => handlePlayerInput(e, rowIdx, colIdx)}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
