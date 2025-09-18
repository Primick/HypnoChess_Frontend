
import React, { useState, useEffect, useRef } from 'react'
import ChessBoard from '../components/ChessBoard'
import { Chess } from 'chess.js'
export default function Play({theme, soundsOn}){
  const [game, setGame] = useState(new Chess())
  const [fen, setFen] = useState(game.fen())
  const [status, setStatus] = useState('Ready')
  const premoveRef = useRef(null)
  useEffect(()=> setFen(game.fen()), [game])
  function playSound(type){ if(!soundsOn) return; try{ const ctx=new (window.AudioContext||window.webkitAudioContext)(); const o=ctx.createOscillator(); const g=ctx.createGain(); if(type==='move'){o.type='sine';o.frequency.value=880;g.gain.value=0.01}else if(type==='capture'){o.type='square';o.frequency.value=440;g.gain.value=0.015}else{o.type='sine';o.frequency.value=220;g.gain.value=0.008} o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime+0.06) }catch(e){} }
  async function onHumanMove(from,to){
    const g=new Chess(game.fen()); const m=g.move({from,to,promotion:'q'}); if(!m) return false; setGame(new Chess(g.fen())); setStatus('You: '+m.san); playSound('move');
    setTimeout(()=>{ if(!g.game_over()){ const moves=g.moves(); const mv=moves[Math.floor(Math.random()*moves.length)]; g.move(mv); setGame(new Chess(g.fen())); playSound('move'); if(g.game_over()) setStatus('Game over') } },400)
    return true
  }
  return (<div className='play-page'><div className='board-column'><div className='board-controls'><button className='btn' onClick={()=>{ setGame(new Chess()); setFen(new Chess().fen()); setStatus('New Game') }}>New</button><button className='btn danger' onClick={()=>{ setGame(new Chess()); setStatus('Aborted'); }}>Abort</button><button className='btn' onClick={()=>alert('Offer draw sent (demo)')}>Offer Draw</button><button className='btn' onClick={()=>{ setStatus('Resigned'); }}>Resign</button></div><ChessBoard fen={fen} onMove={onHumanMove} theme={theme} premoveRef={premoveRef} /><div className='status'>{status}</div></div><aside className='right-column'><div className='panel'>Move list / Analysis (demo)</div><div className='panel'>Clock (demo)</div></aside></div>)
}
