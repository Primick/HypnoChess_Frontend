
import React, { useState } from 'react'
import Home from './pages/Home'
import Game from './pages/Game'
export default function App(){
  const [route, setRoute] = useState('home')
  const [profile, setProfile] = useState({name: 'Player', rating: 1200, avatarColor: '#7c5cff'})
  return (
    <div className='app-root'>
      {route === 'home' &&
        <Home onPlay={() => setRoute('game')} profile={profile} setProfile={setProfile} />
      }
      {route === 'game' &&
        <Game onBack={() => setRoute('home')} profile={profile} setProfile={setProfile} />
      }
    </div>
  )
}
