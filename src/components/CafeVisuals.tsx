import React from 'react';

export const SevenCoffeeEmblem: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="emblemGold" x1="12" y1="16" x2="84" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FCE19A" />
        <stop offset="50%" stopColor="#E5A946" />
        <stop offset="100%" stopColor="#AE6D1D" />
      </linearGradient>
    </defs>
    {/* Steam ribbons */}
    <path
      d="M44 31C39 24 47 17 42 10"
      stroke="url(#emblemGold)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M54 32C50 26 57 20 53 13"
      stroke="url(#emblemGold)"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Cup rim & body */}
    <path
      d="M27 42C27 40.3 28.3 39 30 39H63C64.7 39 66 40.3 66 42V47C66 58.2 57.4 67 46.5 67C35.6 67 27 58.2 27 47V42Z"
      stroke="url(#emblemGold)"
      strokeWidth="3.2"
      fill="rgba(229, 169, 70, 0.1)"
    />
    {/* Espresso surface highlight */}
    <ellipse cx="46.5" cy="43.5" rx="15.5" ry="3.2" fill="url(#emblemGold)" opacity="0.85" />
    {/* Cup handle */}
    <path
      d="M66 44H71.5C75.6 44 79 47.4 79 51.5C79 55.6 75.6 59 71.5 59H64.5"
      stroke="url(#emblemGold)"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
    {/* Sweeping outer saucer swoosh */}
    <path
      d="M17 37C10 49 12 65 25 74C38 83 59 82 74 71C61 78 40 78 27 69C16 61 15 47 19 37Z"
      fill="url(#emblemGold)"
    />
  </svg>
);

export const HeroLatteCupIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative select-none ${className}`}>
    {/* Ambient warm glow behind mug */}
    <div
      className="pointer-events-none absolute -inset-6 rounded-full opacity-60 blur-3xl"
      style={{
        background:
          'radial-gradient(circle at 55% 45%, rgba(235, 174, 76, 0.28), rgba(140, 74, 20, 0.14) 55%, transparent 75%)',
      }}
    />

    <svg viewBox="0 0 420 340" fill="none" className="relative w-full h-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.85)]" aria-hidden="true">
      <defs>
        <linearGradient id="mugBody" x1="90" y1="90" x2="310" y2="255" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2B2420" />
          <stop offset="45%" stopColor="#181310" />
          <stop offset="100%" stopColor="#0C0807" />
        </linearGradient>
        <linearGradient id="mugRim" x1="100" y1="88" x2="292" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4A3B31" />
          <stop offset="50%" stopColor="#F0C778" />
          <stop offset="100%" stopColor="#352922" />
        </linearGradient>
        <radialGradient id="cremaSurface" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C9762C" />
          <stop offset="72%" stopColor="#9B5018" />
          <stop offset="100%" stopColor="#5D2B0B" />
        </radialGradient>
        <linearGradient id="saucerGrad" x1="46" y1="220" x2="352" y2="288" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#332922" />
          <stop offset="50%" stopColor="#15100D" />
          <stop offset="100%" stopColor="#0A0705" />
        </linearGradient>
        <linearGradient id="woodTable" x1="0" y1="265" x2="420" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26160C" />
          <stop offset="50%" stopColor="#3D2212" />
          <stop offset="100%" stopColor="#120A06" />
        </linearGradient>
        <linearGradient id="goldLeaf" x1="330" y1="230" x2="405" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5D922E" />
          <stop offset="100%" stopColor="#2A4F13" />
        </linearGradient>
      </defs>

      {/* Subtle green coffee leaves upper right */}
      <g opacity="0.55">
        <path d="M322 46C348 18 390 22 406 44C382 60 344 64 322 46Z" fill="#3C6B1D" />
        <path d="M350 76C374 56 406 60 416 80C394 94 366 94 350 76Z" fill="#2E5415" />
      </g>

      {/* Animated steam wisps */}
      <path
        d="M175 82C160 58 192 42 178 18"
        stroke="#F6E5C8"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.26"
        className="animate-steam-1"
      />
      <path
        d="M204 78C194 52 222 36 206 12"
        stroke="#FBEFD9"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.32"
        className="animate-steam-2"
      />
      <path
        d="M232 82C222 60 245 44 232 22"
        stroke="#F6E5C8"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.22"
        className="animate-steam-3"
      />

      {/* Dark roasted wood surface */}
      <path d="M18 272C120 258 300 258 402 272V330H18V272Z" fill="url(#woodTable)" opacity="0.88" />

      {/* Saucer */}
      <ellipse cx="198" cy="248" rx="146" ry="38" fill="url(#saucerGrad)" stroke="#49392E" strokeWidth="1.5" />
      <ellipse cx="198" cy="244" rx="112" ry="25" fill="#120D0A" stroke="#2D221C" strokeWidth="1" />

      {/* Roasted beans resting on saucer */}
      <g>
        <ellipse cx="110" cy="236" rx="11" ry="7" transform="rotate(-18 110 236)" fill="#5C3216" />
        <path d="M101 236C106 234 113 235 119 237" stroke="#2A1407" strokeWidth="1.6" />
        <ellipse cx="132" cy="246" rx="10" ry="6.5" transform="rotate(14 132 246)" fill="#4A2610" />
        <path d="M124 245C129 246 135 247 140 246" stroke="#221006" strokeWidth="1.5" />
        <ellipse cx="268" cy="244" rx="11" ry="7" transform="rotate(-12 268 244)" fill="#5C3216" />
        <path d="M260 244C265 242 271 243 276 244" stroke="#2A1407" strokeWidth="1.5" />
      </g>

      {/* Mug handle */}
      <path
        d="M286 128H312C334 128 350 144 350 166C350 188 334 205 312 205H276"
        stroke="#1C1511"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M286 128H312C334 128 350 144 350 166C350 188 334 205 312 205H276"
        stroke="#3A2D25"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Matte black ceramic mug body */}
      <path
        d="M102 106C102 106 105 224 142 243C165 255 231 255 254 243C291 224 294 106 294 106H102Z"
        fill="url(#mugBody)"
      />
      {/* Subtle vertical specular highlight */}
      <path
        d="M124 122C125 168 134 214 148 232"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Gold SE7EN COFFEE print on mug */}
      <g transform="translate(198, 186)" textAnchor="middle">
        <path
          d="M-10 -22C-10 -15 -5 -11 0 -11C5 -11 10 -15 10 -22H-10Z"
          fill="#E8AF4E"
        />
        <path d="M-2 -27C-4 -31 1 -33 -1 -37M3 -27C1 -31 6 -33 4 -37" stroke="#E8AF4E" strokeWidth="1.6" strokeLinecap="round" />
        <text
          y="4"
          fill="#F4C86C"
          fontSize="16"
          fontWeight="800"
          letterSpacing="1.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          SE7EN
        </text>
        <text
          y="17"
          fill="#DDA142"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="3"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          COFFEE
        </text>
      </g>

      {/* Cup rim & latte art */}
      <ellipse cx="198" cy="106" rx="96" ry="24" fill="url(#mugRim)" />
      <ellipse cx="198" cy="106" rx="88" ry="20" fill="url(#cremaSurface)" />
      {/* Rosetta foam art */}
      <g fill="#F8EFE3" opacity="0.94">
        <ellipse cx="198" cy="103" rx="18" ry="6" />
        <ellipse cx="198" cy="110" rx="26" ry="7" />
        <ellipse cx="198" cy="116" rx="16" ry="5" />
        <path d="M198 92C194 98 194 116 198 122C202 116 202 98 198 92Z" />
      </g>

      {/* Foreground coffee beans & fresh leaf */}
      <g>
        <ellipse cx="308" cy="272" rx="16" ry="10" transform="rotate(-16 308 272)" fill="#6C3B1A" stroke="#2D1607" strokeWidth="1.5" />
        <path d="M296 273C304 269 312 270 320 272" stroke="#221006" strokeWidth="2.2" strokeLinecap="round" />

        <ellipse cx="344" cy="282" rx="15" ry="9.5" transform="rotate(14 344 282)" fill="#582E12" stroke="#261105" strokeWidth="1.5" />
        <path d="M333 280C340 282 348 283 355 283" stroke="#221006" strokeWidth="2.2" strokeLinecap="round" />

        <path d="M342 254C364 242 390 246 404 260C382 272 356 270 342 254Z" fill="url(#goldLeaf)" />
        <path d="M346 255C366 256 382 258 398 260" stroke="#7FC142" strokeWidth="1.3" opacity="0.7" />
      </g>
    </svg>
  </div>
);

export const RoastedBeansIllustration: React.FC<{ className?: string }> = ({ className = 'w-28 h-20' }) => (
  <svg viewBox="0 0 140 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="beanGrad" x1="20" y1="20" x2="110" y2="85" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#854B23" />
        <stop offset="55%" stopColor="#542B11" />
        <stop offset="100%" stopColor="#2A1407" />
      </linearGradient>
    </defs>
    {/* Fresh green coffee leaves */}
    <path d="M68 42C86 14 118 12 132 28C116 48 88 54 68 42Z" fill="#467C20" />
    <path d="M72 40C92 34 110 31 128 28" stroke="#8AD04F" strokeWidth="1.4" opacity="0.7" />
    <path d="M78 52C98 38 122 42 130 56C114 68 92 68 78 52Z" fill="#325C15" />
    {/* Three roasted coffee beans */}
    <g transform="rotate(-22 42 62)">
      <ellipse cx="42" cy="62" rx="22" ry="15" fill="url(#beanGrad)" stroke="#231005" strokeWidth="1.5" />
      <path d="M23 62C34 57 50 67 61 62" stroke="#1E0C04" strokeWidth="2.6" strokeLinecap="round" />
    </g>
    <g transform="rotate(14 84 68)">
      <ellipse cx="84" cy="68" rx="21" ry="14" fill="url(#beanGrad)" stroke="#231005" strokeWidth="1.5" />
      <path d="M66 68C77 64 91 72 102 68" stroke="#1E0C04" strokeWidth="2.6" strokeLinecap="round" />
    </g>
    <g transform="rotate(64 62 36)">
      <ellipse cx="62" cy="36" rx="18" ry="12" fill="url(#beanGrad)" stroke="#231005" strokeWidth="1.5" />
      <path d="M47 36C56 32 68 40 77 36" stroke="#1E0C04" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  </svg>
);

export const BurgerAndFriesIllustration: React.FC<{ className?: string }> = ({ className = 'w-full max-w-[260px]' }) => (
  <svg viewBox="0 0 280 230" fill="none" className={`${className} drop-shadow-[0_18px_32px_rgba(0,0,0,0.85)]`} aria-hidden="true">
    <defs>
      <linearGradient id="bunTop" x1="60" y1="65" x2="180" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E69D48" />
        <stop offset="60%" stopColor="#C16F24" />
        <stop offset="100%" stopColor="#854211" />
      </linearGradient>
      <linearGradient id="friesCup" x1="155" y1="75" x2="250" y2="175" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#26201D" />
        <stop offset="100%" stopColor="#0D0A09" />
      </linearGradient>
      <linearGradient id="woodBoard" x1="14" y1="185" x2="225" y2="225" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#5D341B" />
        <stop offset="50%" stopColor="#3E2010" />
        <stop offset="100%" stopColor="#231107" />
      </linearGradient>
    </defs>

    {/* Fries cup in background */}
    <g>
      <g fill="#F6BA3D" stroke="#B77815" strokeWidth="1">
        <rect x="166" y="34" width="11" height="58" rx="3" transform="rotate(-12 166 34)" />
        <rect x="180" y="24" width="11" height="64" rx="3" transform="rotate(-4 180 24)" />
        <rect x="195" y="20" width="11" height="68" rx="3" />
        <rect x="210" y="26" width="11" height="62" rx="3" transform="rotate(5 210 26)" />
        <rect x="224" y="34" width="11" height="56" rx="3" transform="rotate(12 224 34)" />
        <rect x="174" y="42" width="10" height="50" rx="3" transform="rotate(-6 174 42)" fill="#FAD165" />
        <rect x="203" y="36" width="10" height="52" rx="3" transform="rotate(3 203 36)" fill="#FAD165" />
      </g>
      <path d="M162 76H246L236 168C236 174 172 174 172 168L162 76Z" fill="url(#friesCup)" stroke="#3A2F2A" strokeWidth="1.5" />
    </g>

    {/* Rustic round wood board */}
    <ellipse cx="116" cy="198" rx="102" ry="20" fill="url(#woodBoard)" stroke="#764728" strokeWidth="1.5" />
    <ellipse cx="116" cy="193" rx="96" ry="16" fill="#4B2814" opacity="0.65" />

    {/* Bottom bun */}
    <path d="M40 168C40 183 68 190 116 190C164 190 192 183 192 168V158H40V168Z" fill="#BD6D24" />
    {/* Seared beef patty */}
    <rect x="34" y="140" width="164" height="22" rx="11" fill="#4F2614" stroke="#2D1308" strokeWidth="1.5" />
    {/* Melted cheddar slice */}
    <path d="M40 138H192L168 154L116 164L70 151L40 138Z" fill="#FBBF24" />
    {/* Tomato slices */}
    <rect x="44" y="126" width="144" height="11" rx="5.5" fill="#D93829" />
    {/* Crisp green lettuce wave */}
    <path
      d="M32 124C42 114 54 128 66 118C78 109 92 128 106 118C120 109 134 128 148 118C162 109 174 126 196 120C200 126 194 134 182 134H46C34 134 28 128 32 124Z"
      fill="#54A632"
    />
    {/* Sesame top bun */}
    <path d="M38 118C38 78 72 58 116 58C160 58 194 78 194 118H38Z" fill="url(#bunTop)" />
    {/* Sesame seeds */}
    <g fill="#FBE5B6">
      <ellipse cx="78" cy="84" rx="4" ry="2" transform="rotate(-18 78 84)" />
      <ellipse cx="104" cy="74" rx="4" ry="2" transform="rotate(10 104 74)" />
      <ellipse cx="132" cy="76" rx="4" ry="2" transform="rotate(-8 132 76)" />
      <ellipse cx="154" cy="88" rx="4" ry="2" transform="rotate(20 154 88)" />
      <ellipse cx="92" cy="96" rx="4" ry="2" transform="rotate(14 92 96)" />
      <ellipse cx="122" cy="95" rx="4" ry="2" transform="rotate(-14 122 95)" />
      <ellipse cx="64" cy="102" rx="3.5" ry="1.8" transform="rotate(-24 64 102)" />
      <ellipse cx="166" cy="104" rx="3.5" ry="1.8" transform="rotate(25 166 104)" />
    </g>
  </svg>
);

export const GoldWaveDivider: React.FC = () => (
  <div className="relative w-full overflow-hidden leading-none select-none" aria-hidden="true">
    <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="w-full h-14 sm:h-20 block">
      <defs>
        <linearGradient id="waveGold" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4822A" />
          <stop offset="35%" stopColor="#F4CD78" />
          <stop offset="70%" stopColor="#D79434" />
          <stop offset="100%" stopColor="#F0C46B" />
        </linearGradient>
      </defs>
      <path
        d="M0,18 C360,96 920,-10 1440,56 L1440,86 C940,18 360,118 0,44 Z"
        fill="url(#waveGold)"
      />
      <path
        d="M0,44 C360,118 940,18 1440,86 L1440,110 L0,110 Z"
        fill="#080504"
      />
    </svg>
  </div>
);
