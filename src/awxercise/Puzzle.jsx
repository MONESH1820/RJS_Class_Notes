import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'



function Puzzle({ size }) {

  
    <container className="pt-4 text-center">
      <h1>Block Puzzle</h1>
      <Puzzle size={3} />
    </container> 

  const total = size * size;
  const solved = [...Array(total - 1).keys()].map(i => i + 1).concat(null);

  const [board, setBoard] = useState(shuffle(solved));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function canMove(idx) {
    const zeroIdx = board.indexOf(null);
    const r1 = Math.floor(idx / size), c1 = idx % size;
    const r0 = Math.floor(zeroIdx / size), c0 = zeroIdx % size;
    return (Math.abs(r1 - r0) + Math.abs(c1 - c0)) === 1;
  }

  function handleClick(idx) {
    if (!canMove(idx)) return;
    const newBoard = board.slice();
    const zeroIdx = board.indexOf(null);
    [newBoard[idx], newBoard[zeroIdx]] = [newBoard[zeroIdx], newBoard[idx]];
    setBoard(newBoard);
  }

  function resetGame() {
    setBoard(shuffle(solved));
  }

  const isSolved = JSON.stringify(board) === JSON.stringify(solved);

  return (
    <div>
      <div className="d-inline-block">
        {board.map((val, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(idx)}
            className="btn btn-outline-primary m-1"
            style={{ width: '60px', height: '60px', fontSize: '1.2rem' }}
          >
            {val || ''}
          </button>
        ))}
      </div>
      <div className="mt-3">
        <button variant="success" onClick={resetGame}>
          Shuffle
        </button>
      </div>
      {isSolved && <h4 className="mt-3 text-success">You Win!</h4>}
    </div>
  );
}

export default Puzzle;
