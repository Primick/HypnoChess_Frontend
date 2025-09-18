
import React, { useEffect, useState } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Play from './pages/Play'
import BattlePass from './pages/BattlePass'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
export default function App(){
  const [ready, setReady] = useState(false)
  const [route, setRoute] = useState('home')
  const [theme, setTheme] = useState(localStorage.getItem('hypno_theme')||null)
  const [soundsOn, setSoundsOn] = useState(localStorage.getItem('hypno_sounds')!=='false')
  useEffect(()=>{ setTimeout(()=> setReady(true), 1200) },[])
  useEffect(()=> localStorage.setItem('hypno_theme', theme), [theme])
  useEffect(()=> localStorage.setItem('hypno_sounds', soundsOn), [soundsOn])
  if(!ready) return <LoadingScreen />
  if(!theme) return (<div className='theme-chooser'><div className='chooser-card'><h2>Choose Your Theme</h2><p>Pick a theme to personalize HypnoChess</p><div className='chooser-buttons'><button className='btn primary' onClick={()=>setTheme('dark')}>🌑 Dark</button><button className='btn' onClick={()=>setTheme('light')}>☀️ Light</button></div></div></div>)
  return (<div className={'app '+(theme==='dark'?'theme-dark':'theme-light')}><Navbar onNavigate={setRoute} theme={theme} profile={{name:'Player',rating:1200}} openSettings={()=>setRoute('settings')} /><div className='top-rect-wrap'><div className='battle-rect' onClick={()=>setRoute('battlepass')}>🎯 Battle Pass</div></div><main className='main-view'>{route==='home'&&<Home onPlay={()=>setRoute('play')}/>} {route==='play'&&<Play theme={theme} soundsOn={soundsOn}/>} {route==='battlepass'&&<BattlePass/>} {route==='profile'&&<Profile/>} {route==='settings'&&<Settings theme={theme} setTheme={setTheme} soundsOn={soundsOn} setSoundsOn={setSoundsOn}/>}</main></div>)
}
