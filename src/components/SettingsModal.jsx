
import React, { useState } from 'react'
export default function SettingsModal({onClose, profile, setProfile}){
  const [name, setName] = useState(profile.name)
  const [color, setColor] = useState(profile.avatarColor)
  return (
    <div className='modal-backdrop'>
      <div className='modal'>
        <h3>Settings</h3>
        <label>Display Name</label>
        <input value={name} onChange={(e)=>setName(e.target.value)} />
        <label>Avatar Color</label>
        <input type='color' value={color} onChange={(e)=>setColor(e.target.value)} />
        <div className='modal-actions'>
          <button className='btn' onClick={()=>{ setProfile({...profile, name, avatarColor: color}); onClose() }}>Save</button>
          <button className='btn ghost' onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}
