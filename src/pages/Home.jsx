
import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import SettingsModal from '../components/SettingsModal'
export default function Home({ onPlay, profile, setProfile }){
  const [showSettings, setShowSettings] = useState(false)
  return (
    <div className='page'>
      <Navbar profile={profile} onOpenSettings={() => setShowSettings(true)} />
      <main className='home-main'>
        <section className='hero'>
          <h1>HypnoChess</h1>
          <p className='tag'>Next‑Gen chess — modern UX, powerful features.</p>
          <div className='cta'>
            <button className='btn primary' onClick={onPlay}>Play Now</button>
            <button className='btn' onClick={()=>alert('Tournaments, leaderboards, and lessons will be enabled once backend is deployed.')}>Tournaments</button>
          </div>
        </section>
        <aside className='panels'>
          <div className='panel'>
            <h3>Profile</h3>
            <div className='profile-card'>
              <div className='avatar' style={{background: profile.avatarColor}}>{profile.name.charAt(0)}</div>
              <div className='p-info'>
                <div className='p-name'>{profile.name}</div>
                <div className='p-rating'>{profile.rating} • Hypnotizer ladder</div>
              </div>
            </div>
          </div>
          <div className='panel'>
            <h3>Quick Settings</h3>
            <div className='settings-grid'>
              <button className='btn' onClick={()=>setShowSettings(true)}>Customize</button>
              <button className='btn' onClick={()=>alert('Friends, Clubs and Chat will be available soon.')}>Social</button>
            </div>
          </div>
          <div className='panel'>
            <h3>News</h3>
            <div className='muted'>New season starts soon — arena emperor event announced.</div>
          </div>
        </aside>
      </main>
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} profile={profile} setProfile={setProfile} />}
    </div>
  )
}
