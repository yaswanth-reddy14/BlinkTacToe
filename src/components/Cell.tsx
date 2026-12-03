import React from 'react';
import { CellValue } from '../types/gameTypes';

interface CellProps {
  value: CellValue;
  onClick: () => void;
  isWinningCell: boolean;
  position: number;
  disabled: boolean;
}

const Cell: React.FC<CellProps> = ({ value, onClick, isWinningCell, position, disabled }) => {
  const getPlayerClass = () => {
    if (!value) return '';
    return value.player === 1 ? 'player-one' : 'player-two';
  };

  return (
    <button
      type="button"
      disabled={disabled || !!value}
      aria-label={`Cell ${position + 1}, ${value ? `player ${value.player}, ${value.emoji}` : 'empty'}`}
      className={`
        flex items-center justify-center w-[min(6rem,22vw)] aspect-square md:w-28 bg-white
        rounded-lg shadow-md border-2 transition-all duration-300
        hover:shadow-lg ${getPlayerClass()} 
        ${isWinningCell ? 'winning-cell animate-pulse border-amber-400 border-4' : 'border-gray-200'}
      `}
      onClick={onClick}
    >
      {value && (
        <span className="text-5xl md:text-6xl animate-pop-in">{value.emoji}</span>
      )}
    </button>
  );
};

export default Cell;
