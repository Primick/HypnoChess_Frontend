
import React, { useEffect, useState, useRef } from 'react'
import Navbar from '../components/Navbar'
import ChessBoard from '../components/ChessBoard'
import SettingsModal from '../components/SettingsModal'
import { Chess } from 'chess.js'
const THEMES = {
  wood: {bg:'#c4a484', light:'#f0d9b5', dark:'#b58863', boardBg:'#6b4b2f'},
  green: {bg:'#e6f0e6', light:'#f0d9b5', dark:'#b58863', boardBg:'#345c3a'},
  dark: {bg:'#0b1020', light:'#eee', dark:'#666', boardBg:'#101218'}
}
export default function Game({ onBack, profile, setProfile }){
  const [showSettings, setShowSettings] = useState(false)
  const [theme, setTheme] = useState('wood')
  const [game, setGame] = useState(new Chess())
  const [fen, setFen] = useState(game.fen())
  const [playingAI, setPlayingAI] = useState(true)
  const [aiLevel, setAiLevel] = useState(2)
  const [status, setStatus] = useState('Ready')
  const premoveRef = useRef(null)
  useEffect(()=> setFen(game.fen()), [game])
  function playTone(type){ try{ const ctx = new (window.AudioContext || window.webkitAudioContext)(); const o = ctx.createOscillator(); const g = ctx.createGain(); o.type = type === 'capture' ? 'square' : 'sine'; o.frequency.value = type === 'move' ? 880 : type === 'capture' ? 440 : 220; g.gain.value = 0.02; o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.06) }catch(e){} }
  async function onHumanMove(from, to){
    const g = new Chess(game.fen())
    const m = g.move({from,to,promotion:'q'})
    if(!m) return false
    setGame(new Chess(g.fen()))
    setStatus('You: ' + m.san)
    playTone('move')
    if(playingAI){
      setTimeout(()=>{
        const ai = computeBestMove(new Chess(g.fen()), aiLevel)
        if(ai){ g.move(ai); setGame(new Chess(g.fen())); playTone('move') }
        if(g.game_over()){ finalize(g) }
      }, 250)
    }
    return true
  }
  function finalize(g){ if(g.in_checkmate()) setStatus('Checkmate - ' + (g.turn()==='b'?'White':'Black') + ' wins'); else if(g.in_draw()) setStatus('Draw'); playTone('capture') }
  function evaluateBoard(g){ const vals = {p:1,n:3,b:3,r:5,q:9,k:0}; const board = g.board(); let score=0; for(let r=0;r<8;r++)for(let c=0;c<8;c++){ const sq=board[r][c]; if(sq){ score += (sq.color==='w'? vals[sq.type]: -vals[sq.type]) } } return score }
  function computeBestMove(g, depth){
    function minimax(node, depth, alpha, beta, maximizing){
      if(depth===0 || node.game_over()) return evaluateBoard(node)
      const moves = node.moves({verbose:true})
      if(maximizing){
        let maxEval=-Infinity; for(const m of moves){ const child=new Chess(node.fen()); child.move({from:m.from,to:m.to,promotion:m.promotion||'q'}); const val=minimax(child, depth-1, alpha, beta, false); if(val>maxEval) maxEval=val; if(val>alpha) alpha=val; if(beta<=alpha) break } return maxEval
      } else {
        let minEval=Infinity; for(const m of moves){ const child=new Chess(node.fen()); child.move({from:m.from,to:m.to,promotion:m.promotion||'q'}); const val=minimax(child, depth-1, alpha, beta, true); if(val<minEval) minEval=val; if(val<beta) beta=val; if(beta<=alpha) break } return minEval
      }
    }
    const moves = g.moves({verbose:true}); let best=null; let bestScore=-Infinity
    for(const m of moves){ const child=new Chess(g.fen()); child.move({from:m.from,to:m.to,promotion:m.promotion||'q'}); const score=minimax(child, depth-1, -Infinity, Infinity, false); if(score>bestScore){ bestScore=score; best=m } }
    return best
  }
  function newGame(){ const g = new Chess(); setGame(g); setFen(g.fen()); setStatus('New game') }
  return (
    <div className='page'>
      <Navbar profile={profile} onBack={onBack} onOpenSettings={()=>setShowSettings(true)} />
      <main className='game-main'>
        <section className='board-area'>
          <div className='board-top'>
            <div className='btns'>
              <button className='btn' onClick={newGame}>New</button>
              <button className='btn' onClick={()=>setPlayingAI(!playingAI)}>{playingAI?'AI On':'AI Off'}</button>
              <select value={aiLevel} onChange={(e)=>setAiLevel(Number(e.target.value))}>
                <option value={1}>AI Level 1</option>
                <option value={2}>AI Level 2</option>
                <option value={3}>AI Level 3</option>
              </select>
            </div>
            <div className='status-bar'>{status}</div>
          </div>
          <ChessBoard fen={fen} onMove={onHumanMove} theme={THEMES[theme]} premoveRef={premoveRef} />
        </section>
        <aside className='right-panel'>
          <div className='panel'>
            <h3>Themes</h3>
            <div className='theme-list'>
              <button className='theme-btn' onClick={()=>setTheme('wood')}>Wood</button>
              <button className='theme-btn' onClick={()=>setTheme('green')}>Green</button>
              <button className='theme-btn' onClick={()=>setTheme('dark')}>Dark</button>
            </div>
          </div>
          <div className='panel'>
            <h3>Profile</h3>
            <div className='profile-mini'>
              <div className='avatar' style={{background: profile.avatarColor}}>{profile.name.charAt(0)}</div>
              <div>{profile.name}</div>
              <div className='muted'>{profile.rating} • Hypnotizer ladder</div>
            </div>
          </div>
          <div className='panel small'>
            <h4>Shortcuts</h4>
            <ul>
              <li>Premove supported</li>
              <li>AI levels 1–3 (more soon)</li>
              <li>Custom themes & sounds</li>
            </ul>
          </div>
        </aside>
      </main>
      {showSettings && <SettingsModal onClose={()=>setShowSettings(false)} profile={profile} setProfile={setProfile} />}
    </div>
  )
}
