
import React, { useState, useEffect } from 'react'
import { Chess } from 'chess.js'
const PIECE_UNICODE = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚'
}
function squareColor(r,c){ return (r+c)%2===0 ? 'light' : 'dark' }
export default function ChessBoard({ fen, onMove, theme, premoveRef }){
  const [game, setGame] = useState(new Chess(fen))
  const [board, setBoard] = useState(game.board())
  const [selected, setSelected] = useState(null)
  const [orientation, setOrientation] = useState('white')
  useEffect(()=>{ const g = new Chess(fen); setGame(g); setBoard(g.board()); setSelected(null) },[fen])
  function handleClick(r,c){
    const file = 'abcdefgh'[c]
    const rank = 8 - r
    const sq = file + rank
    if(selected === null){ const piece = board[r][c]; if(!piece) return; setSelected(sq) }
    else { const from = selected; const to = sq; const success = onMove(from,to); setSelected(null); if(!success){ premoveRef.current = {from: selected, to: sq}; setTimeout(()=>{ premoveRef.current = null }, 5000) } }
  }
  const rows = []
  const rLoop = orientation === 'white' ? [...Array(8).keys()] : [...Array(8).keys()].reverse()
  for(let rr=0; rr<8; rr++){
    const r = rLoop[rr]
    const cols = []
    const cLoop = orientation === 'white' ? [...Array(8).keys()] : [...Array(8).keys()].reverse()
    for(let cc=0; cc<8; cc++){
      const c = cLoop[cc]
      const sqColor = squareColor(r,c)
      const piece = board[r][c]
      let pieceKey = ''
      if(piece) pieceKey = (piece.color === 'w' ? 'w' : 'b') + piece.type
      cols.push(
        <td key={c} className={'square '+sqColor} onClick={()=>handleClick(r,c)} style={{background: sqColor==='light' ? theme.light : theme.dark}}>
          <div className='cell'>
            {piece ? <span className={'piece '+(piece.color==='w' ? 'white':'black')}>{PIECE_UNICODE[pieceKey]}</span> : null}
          </div>
        </td>
      )
    }
    rows.push(<tr key={r}>{cols}</tr>)
  }
  return (
    <div className='boardwrap' style={{background: theme.boardBg}}>
      <table className='board'><tbody>{rows}</tbody></table>
    </div>
  )
}
