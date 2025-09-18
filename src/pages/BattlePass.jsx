
import React, { useState } from 'react'
export default function BattlePass(){
  const tiers = Array.from({length:12}, (_,i)=>({id:i+1,name:'Tier '+(i+1),unlocked:i<3}))
  const [progress,setProgress]=useState(3); const [prestige,setPrestige]=useState(0)
  function claim(t){ if(t.unlocked) alert('Claimed '+t.name) }
  function doPrestige(){ if(progress<tiers.length) return alert('Finish the pass first'); setProgress(0); setPrestige(prestige+1); alert('Prestiged!') }
  return (<div className='bp-page'><h2>Battle Pass</h2><div className='tower-wrap'><div className='tower'>{tiers.map(t=>(<div key={t.id} className={'tier '+(t.id<=progress?'unlocked':'locked')}><div className='tier-card'><div className='tier-name'>{t.name}</div><div className='tier-reward'>Reward: Skin {(t.id)}</div>{t.id<=progress ? <button className='btn' onClick={()=>claim(t)}>Claim</button> : <div className='locked-txt'>Locked</div>}</div></div>))}</div></div><div className='bp-actions'><button className='btn primary' onClick={()=>setProgress(p=>Math.min(tiers.length,p+1))}>Simulate Progress</button><button className='btn' onClick={doPrestige}>Prestige Reset</button></div></div>)
}
