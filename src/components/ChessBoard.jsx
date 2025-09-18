
import React, { useState, useEffect } from 'react'
import { Chess } from 'chess.js'
const PIECE_UNICODE = { wp:'♙', wn:'♘', wb:'♗', wr:'♖', wq:'♕', wk:'♔', bp:'♟', bn:'♞', bb:'♝', br:'♜', bq:'♛', bk:'♚' }
function squareColor(r,c){ return (r+c)%2===0 ? 'light' : 'dark' }
export default function ChessBoard({fen,onMove,theme,premoveRef}){
  const [game,setGame]=useState(new Chess(fen)); const [board,setBoard]=useState(game.board()); const [selected,setSelected]=useState(null)
  useEffect(()=>{ const g=new Chess(fen); setGame(g); setBoard(g.board()); setSelected(null) },[fen])
  function handleClick(r,c){ const file='abcdefgh'[c]; const rank=8-r; const sq=file+rank; if(selected===null){ const piece=board[r][c]; if(!piece) return; setSelected(sq) } else { const from=selected; const to=sq; const success=onMove(from,to); setSelected(null); if(!success){ premoveRef.current={from:from,to:to}; setTimeout(()=>premoveRef.current=null,5000) } } }
  const rows=[]; for(let r=0;r<8;r++){ const cols=[]; for(let c=0;c<8;c++){ const sqColor=squareColor(r,c); const piece=board[r][c]; let pieceKey=''; if(piece) pieceKey=(piece.color==='w'?'w':'b')+piece.type; cols.push(<td key={c} className={'square '+sqColor} onClick={()=>handleClick(r,c)} style={{background: sqColor==='light' ? theme.light : theme.dark}}><div className='cell'>{ piece ? <span className={'piece '+(piece.color==='w'?'white':'black')}>{PIECE_UNICODE[pieceKey]}</span> : null }</div></td>) } rows.push(<tr key={r}>{cols}</tr>) }
  return <div className='boardwrap' style={{background: theme.boardBg}}><table className='board'><tbody>{rows}</tbody></table></div>
}
