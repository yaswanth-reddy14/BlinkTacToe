import React from 'react';
import Cell from './Cell';
import { CellValue } from '../types/gameTypes';

interface BoardProps {
  board: CellValue[];
  onCellClick: (index: number) => void;
  winningLine: number[] | null;
  disabled: boolean;
}

const Board: React.FC<BoardProps> = ({ board, onCellClick, winningLine, disabled }) => {
  const isWinningCell = (index: number) => {
    return winningLine !== null && winningLine.includes(index);
  };

  return (
    <div role="group" aria-label="Game board" className="grid grid-cols-3 gap-3 md:gap-4 mx-auto">
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          position={index}
          disabled={disabled}
          onClick={() => onCellClick(index)}
          isWinningCell={isWinningCell(index)}
        />
      ))}
    </div>
  );
};

export default Board;
