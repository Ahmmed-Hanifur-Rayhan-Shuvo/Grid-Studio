import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-darker flex items-center justify-center z-[9999]">
      <div className="text-center">
        <div className="text-4xl font-display text-light mb-4">
          <span className="text-primary">GRID</span>//<span className="text-light">STUDIO</span>
        </div>
        
        {/* Simple CSS Spinner */}
        <div className="flex justify-center items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
        
        <p className="text-text text-sm mt-4 tracking-[2px]">LOADING...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;