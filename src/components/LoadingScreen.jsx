import React, { useEffect } from 'react';

export default function LoadingScreen() {
  useEffect(() => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();

      o.type = 'sine';
      o.frequency.value = 480;
      g.gain.value = 0.002;

      o.connect(g);
      g.connect(ctx.destination);

      o.start();
      o.stop(ctx.currentTime + 0.06);
    } catch (e) {}
  }, []);

  return (
    <div className='loading-screen'>
      <div className='logo-wrap'>
        <div className='logo-outer'>
          <div className='logo-inner'>HC</div>
        </div>
        <div className='logo-text'>HypnoChess</div>
      </div>
      <div className='loading-dots'>
        Loading<span className='dots'>...</span>
      </div>
    </div>
  );
}
