
import React from 'react'
export default function Navbar({profile, onBack, onOpenSettings}){
  return (
    <header className='nav'>
      <div className='nav-left'>
        {onBack && <button className='btn ghost' onClick={onBack}>← Back</button>}
        <div className='brand'>HypnoChess</div>
      </div>
      <div className='nav-right'>
        <div className='nav-item muted'>Season 1</div>
        <div className='nav-item'>
          <div className='avatar-sm' style={{background: profile.avatarColor}}>{profile.name.charAt(0)}</div>
        </div>
        <button className='btn ghost' onClick={onOpenSettings}>Settings</button>
      </div>
    </header>
  )
}
