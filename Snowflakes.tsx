"'use client';

import { useEffect, useState } from 'react';

const snowflakeCss = `
  .snowflake {
    position: absolute;
    background: white;
    border-radius: 50%;
    pointer-events: none;
    animation: snowfall linear infinite;
  }

  @keyframes snowfall {
    0% {
      transform: translateY(-10px) rotate(0deg);
    }
    100% {
      transform: translateY(100vh) rotate(360deg);
    }
  }
`;

function Snowflakes() {
  const [isDecember, setIsDecember] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const now = new Date();
    // месяц 11 = декабрь
    if (now.getMonth() === 11) {
      setIsDecember(true);
    }
  }, []);

  // Рендерим только на клиенте — иначе hydration mismatch из-за Math.random
  if (!mounted || !isDecember) return null;

  const snowflakes = Array.from({ length: 40 }, (_, i) => {
    const left = Math.random() * 100;
    const delay = Math.random() * 10;
    const duration = 6 + Math.random() * 8;
    const size = 4 + Math.random() * 6;
    const opacity = 0.3 + Math.random() * 0.7;

    return (
      <div
        key={i}
        className='snowflake'
        style={{
          left: `${left}%`,
          top: '-10%',
          width: `${size}px`,
          height: `${size}px`,
          opacity,
          animation: `snowfall ${duration}s linear ${delay}s infinite`,
        }}
      />
    );
  });

  return (
    <>
      <style>{snowflakeCss}</style>
      <div style={{ position: 'fixed', inset: 0, zIndex: 50, pointerEvents: 'none', overflow: 'hidden' }}>
        {snowflakes}
      </div>
    </>
  );
}

export default Snowflakes;"
