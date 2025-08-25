import React from 'react';
import './BackgroundPattern.css';

const BackgroundPattern: React.FC = () => {
  console.log('BackgroundPattern está sendo renderizado!');
  
  return (
    <div className="svg-background">
      <svg
        viewBox="0 0 1440 600"
        width="100%"
        height="100%"
        preserveAspectRatio="none"
        className="svg-bg-shape"
      >
        <defs>
          <linearGradient id="greenGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8bc34a" />
            <stop offset="100%" stopColor="#086c2c" />
          </linearGradient>
        </defs>
        <path
          d="M0,400 Q360,300 720,400 T1440,400 L1440,600 L0,600 Z"
          fill="url(#greenGradient)"
          opacity="0.25"
        />
        <path
          d="M0,350 Q480,250 960,350 T1440,350 L1440,600 L0,600 Z"
          fill="url(#greenGradient)"
          opacity="0.35"
        />
        <circle cx="1200" cy="120" r="80" fill="#8bc34a" opacity="0.12" />
        <circle cx="200" cy="80" r="60" fill="#086c2c" opacity="0.10" />
        <circle cx="800" cy="500" r="100" fill="#4caf50" opacity="0.10" />
      </svg>
    </div>
  );
};

export default BackgroundPattern; 