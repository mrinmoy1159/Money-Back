import React from 'react';

interface BackgroundSceneProps {
  children?: React.ReactNode;
}

export const BackgroundScene: React.FC<BackgroundSceneProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#F7B6D2] via-[#EE8FBE] to-[#E94C91] flex flex-col justify-between select-none">
      
      {/* 1. RETRO PIXEL STAR FIELD & SKY DITHERING */}
      <div className="absolute inset-0 pixel-dither-bg opacity-30 pointer-events-none"></div>

      {/* 8-Bit Sky Stars & Moon */}
      <div className="absolute top-4 right-4 sm:top-8 sm:right-12 z-0">
        {/* Pixel Moon */}
        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#FFF8FC] border-4 border-[#8E174D] shadow-[4px_4px_0px_#8E174D] relative flex items-center justify-center">
          <div className="w-3 h-3 bg-[#F7B6D2] border-2 border-[#8E174D] rounded-full absolute top-2 left-2 opacity-80"></div>
          <div className="w-2 h-2 bg-[#F7B6D2] border border-[#8E174D] rounded-full absolute bottom-2 right-2 opacity-80"></div>
        </div>
      </div>

      {/* 2. FLOATING PIXEL CLOUDS (PARALLAX LAYERS) */}
      <div className="absolute top-8 left-0 right-0 h-40 pointer-events-none overflow-hidden z-0">
        {/* Cloud 1 (Left Top) */}
        <div className="absolute top-2 left-[3%] animate-float-slow opacity-90">
          <div className="relative flex flex-col items-center">
            <div className="flex items-end gap-0">
              <div className="w-5 h-5 bg-[#FFF8FC] border-t-4 border-l-4 border-[#8E174D]"></div>
              <div className="w-9 h-9 bg-[#FFF8FC] border-t-4 border-[#8E174D]"></div>
              <div className="w-6 h-6 bg-[#FFF8FC] border-t-4 border-r-4 border-[#8E174D]"></div>
            </div>
            <div className="w-20 sm:w-24 h-5 bg-[#FFF8FC] border-b-4 border-l-4 border-r-4 border-[#8E174D] shadow-[3px_3px_0px_#8E174D]"></div>
          </div>
        </div>

        {/* Cloud 2 (Right Top) */}
        <div className="absolute top-12 right-[10%] animate-float-slow [animation-delay:1.5s] opacity-85">
          <div className="relative flex flex-col items-center">
            <div className="flex items-end gap-0">
              <div className="w-7 h-7 bg-[#FFF8FC] border-t-4 border-l-4 border-[#8E174D]"></div>
              <div className="w-10 h-10 bg-[#FFF8FC] border-t-4 border-[#8E174D]"></div>
              <div className="w-7 h-7 bg-[#FFF8FC] border-t-4 border-r-4 border-[#8E174D]"></div>
            </div>
            <div className="w-24 sm:w-28 h-5 bg-[#FFF8FC] border-b-4 border-l-4 border-r-4 border-[#8E174D] shadow-[3px_3px_0px_#8E174D]"></div>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER CONTENT PASS-THROUGH */}
      <div className="relative z-20 flex-1 flex flex-col w-full">
        {children}
      </div>

      {/* 3. SMALL PIXEL CITY SKYLINE & 4. PIXEL HILLS/MOUNTAINS AT BOTTOM */}
      <div className="relative w-full z-10 pointer-events-none mt-auto">

        {/* RETRO PIXEL SKYLINE BUILDINGS */}
        <div className="w-full flex items-end justify-between px-2 sm:px-8 opacity-90 translate-y-3">
          
          {/* Building 1 (Tower with Antenna) */}
          <div className="flex flex-col items-center">
            <div className="w-1 h-6 bg-[#8E174D]"></div>
            <div className="w-2.5 h-2.5 bg-[#FFD700] border-2 border-[#8E174D] animate-pulse"></div>
            <div className="w-10 sm:w-12 h-20 sm:h-24 bg-[#D4146E] border-t-4 border-x-4 border-[#8E174D] relative p-1 grid grid-cols-2 gap-1 content-start">
              <div className="w-2.5 h-2.5 bg-[#FFD700] border border-[#8E174D]"></div>
              <div className="w-2.5 h-2.5 bg-[#FFF8FC] border border-[#8E174D]"></div>
              <div className="w-2.5 h-2.5 bg-[#FFF8FC] border border-[#8E174D]"></div>
              <div className="w-2.5 h-2.5 bg-[#FFD700] border border-[#8E174D]"></div>
            </div>
          </div>

          {/* Building 2 (Wide Office) */}
          <div className="w-14 sm:w-20 h-16 sm:h-20 bg-[#E94C91] border-t-4 border-x-4 border-[#8E174D] p-1 grid grid-cols-3 gap-1 content-start hidden xs:grid">
            <div className="w-2.5 h-2.5 bg-[#FFF8FC] border border-[#8E174D]"></div>
            <div className="w-2.5 h-2.5 bg-[#FFD700] border border-[#8E174D]"></div>
            <div className="w-2.5 h-2.5 bg-[#FFF8FC] border border-[#8E174D]"></div>
          </div>

          {/* Building 3 (Bank Vault Skyline Feature) */}
          <div className="flex flex-col items-center">
            <div className="px-1.5 py-0.5 bg-[#FFD700] border-2 border-[#8E174D] text-[7px] sm:text-[8px] font-press-start text-[#8E174D]">
              BANK
            </div>
            <div className="w-16 sm:w-24 h-22 sm:h-28 bg-[#D4146E] border-t-4 border-x-4 border-[#8E174D] p-1.5 flex flex-col items-center gap-1">
              <div className="w-full h-1.5 bg-[#8E174D]"></div>
              <div className="flex justify-around w-full mt-1">
                <div className="w-1.5 h-12 bg-[#FFF8FC] border border-[#8E174D]"></div>
                <div className="w-1.5 h-12 bg-[#FFF8FC] border border-[#8E174D]"></div>
                <div className="w-1.5 h-12 bg-[#FFF8FC] border border-[#8E174D]"></div>
              </div>
            </div>
          </div>

          {/* Building 4 (Retro Clock Tower) */}
          <div className="w-12 sm:w-16 h-24 sm:h-32 bg-[#E94C91] border-t-4 border-x-4 border-[#8E174D] flex flex-col items-center p-1">
            <div className="w-5 h-5 rounded-full bg-[#FFF8FC] border-2 border-[#8E174D] flex items-center justify-center mt-1">
              <div className="w-1 h-1 bg-[#8E174D] rounded-full"></div>
            </div>
          </div>
        </div>

        {/* PIXEL-ART HILLS & MOUNTAINS (STEPPED RIDGES) */}
        <div className="relative w-full h-20 sm:h-28 overflow-hidden">
          
          {/* Background Mountain Ridge (Deep Magenta) */}
          <svg className="absolute bottom-5 w-full h-20 text-[#D4146E]" preserveAspectRatio="none" viewBox="0 0 1200 120">
            <path
              fill="currentColor"
              stroke="#8E174D"
              strokeWidth="4"
              d="M0,120 L0,70 L50,70 L50,40 L100,40 L100,20 L150,20 L150,50 L220,50 L220,10 L300,10 L300,60 L400,60 L400,30 L480,30 L480,70 L600,70 L600,15 L700,15 L700,50 L820,50 L820,25 L920,25 L920,65 L1040,65 L1040,35 L1120,35 L1120,80 L1200,80 L1200,120 Z"
            />
          </svg>

          {/* Foreground Pixel Hill Ridge (Plum Dark) */}
          <svg className="absolute bottom-0 w-full h-16 text-[#8E174D]" preserveAspectRatio="none" viewBox="0 0 1200 100">
            <path
              fill="currentColor"
              d="M0,100 L0,50 L80,50 L80,30 L160,30 L160,50 L260,50 L260,20 L380,20 L380,45 L500,45 L500,15 L620,15 L620,40 L740,40 L740,25 L860,25 L860,55 L980,55 L980,35 L1100,35 L1100,60 L1200,60 L1200,100 Z"
            />
          </svg>

          {/* Pixel Grass & Flower Accents */}
          <div className="absolute bottom-1 w-full flex justify-around items-center px-4">
            <span className="font-press-start text-[9px] text-[#FFD700]">✿</span>
            <span className="font-press-start text-[9px] text-[#FFF8FC]">🌱</span>
            <span className="font-press-start text-[9px] text-[#FFD700]">✿</span>
            <span className="font-press-start text-[9px] text-[#E94C91]">❀</span>
            <span className="font-press-start text-[9px] text-[#FFD700]">✿</span>
          </div>

        </div>

        {/* SOLID RETRO BOTTOM FLOOR STRIP */}
        <div className="w-full h-3.5 bg-[#8E174D] border-t-4 border-[#FFF8FC]/30 flex items-center justify-center">
          <div className="w-full h-1 bg-[#E94C91]"></div>
        </div>

      </div>
    </div>
  );
};
