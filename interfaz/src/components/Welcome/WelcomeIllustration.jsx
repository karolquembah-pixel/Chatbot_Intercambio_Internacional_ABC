import { useLanguage } from '../../i18n/useLanguage';

export function WelcomeIllustration() {
  const { t } = useLanguage();

  return (
    <svg
      viewBox="0 0 560 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={t.welcome.illustrationAlt}
      className="welcome-illustration__svg"
    >
      <defs>
        <linearGradient id="illuBgHalo" x1="60" y1="30" x2="500" y2="410" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6EEFF" />
          <stop offset="55%" stopColor="#F3EFFF" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>

        <linearGradient id="illuCampusGrad" x1="150" y1="115" x2="420" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EDF2FF" />
        </linearGradient>

        <linearGradient id="illuDomeGrad" x1="250" y1="88" x2="320" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D98F0" />
          <stop offset="100%" stopColor="#8F7DF0" />
        </linearGradient>

        <linearGradient id="illuRouteGrad" x1="78" y1="188" x2="478" y2="144" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B71D8" />
          <stop offset="50%" stopColor="#7C68E2" />
          <stop offset="100%" stopColor="#5D8EF0" />
        </linearGradient>

        <linearGradient id="illuCoatBlue" x1="138" y1="220" x2="215" y2="335" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4278DF" />
          <stop offset="100%" stopColor="#2F62C9" />
        </linearGradient>

        <linearGradient id="illuCoatLav" x1="335" y1="224" x2="418" y2="335" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8D7BEF" />
          <stop offset="100%" stopColor="#6953D4" />
        </linearGradient>

        <filter id="illuSoftShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#2F62C9" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Ambient geometric backdrop */}
      <circle cx="282" cy="222" r="186" fill="url(#illuBgHalo)" />
      <circle cx="282" cy="222" r="154" stroke="#D7E3FF" strokeWidth="1.2" strokeDasharray="5 6" />
      <circle cx="282" cy="222" r="204" stroke="#E5DEFF" strokeWidth="1" />

      {/* Stylized University Campus Architecture */}
      <g filter="url(#illuSoftShadow)">
        {/* Main academic building base */}
        <rect x="148" y="168" width="268" height="172" rx="14" fill="url(#illuCampusGrad)" stroke="#D5E2FF" strokeWidth="1.5" />

        {/* Central portico & pediment */}
        <path d="M224 168L282 132L340 168H224Z" fill="#DCE6FF" stroke="#B7CEFF" strokeWidth="1.4" />
        <rect x="234" y="168" width="96" height="172" fill="#FFFFFF" />

        {/* Campus dome */}
        <path d="M250 132C250 112 264 98 282 98C300 98 314 112 314 132H250Z" fill="url(#illuDomeGrad)" opacity="0.92" />
        <rect x="280.5" y="84" width="3" height="14" rx="1.5" fill="#7C68E2" />

        {/* Classical modern columns */}
        <rect x="244" y="176" width="8" height="142" rx="4" fill="#E3ECFF" />
        <rect x="266" y="176" width="8" height="142" rx="4" fill="#E3ECFF" />
        <rect x="290" y="176" width="8" height="142" rx="4" fill="#E3ECFF" />
        <rect x="312" y="176" width="8" height="142" rx="4" fill="#E3ECFF" />

        {/* Tall campus windows (left & right wings) */}
        <rect x="168" y="190" width="18" height="32" rx="9" fill="#E4EEFF" />
        <rect x="196" y="190" width="18" height="32" rx="9" fill="#EDE8FF" />
        <rect x="168" y="238" width="18" height="32" rx="9" fill="#EDE8FF" />
        <rect x="196" y="238" width="18" height="32" rx="9" fill="#E4EEFF" />

        <rect x="350" y="190" width="18" height="32" rx="9" fill="#E4EEFF" />
        <rect x="378" y="190" width="18" height="32" rx="9" fill="#EDE8FF" />
        <rect x="350" y="238" width="18" height="32" rx="9" fill="#EDE8FF" />
        <rect x="378" y="238" width="18" height="32" rx="9" fill="#E4EEFF" />

        {/* Campus entrance steps */}
        <rect x="218" y="330" width="128" height="10" rx="5" fill="#D5E2FF" />
      </g>

      {/* International Mobility Trajectory Arc */}
      <path
        d="M84 188C145 78 408 62 476 154"
        stroke="url(#illuRouteGrad)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />

      {/* Connected origin / hub / destination nodes */}
      <g className="welcome-illustration__float">
        <circle cx="84" cy="188" r="10" fill="#FFFFFF" stroke="#3B71D8" strokeWidth="2.5" />
        <circle cx="84" cy="188" r="4" fill="#3B71D8" />

        <circle cx="282" cy="84" r="7" fill="#FFFFFF" stroke="#7C68E2" strokeWidth="2.2" />
        <circle cx="282" cy="84" r="3" fill="#7C68E2" />

        <circle cx="476" cy="154" r="10" fill="#FFFFFF" stroke="#6B9BF2" strokeWidth="2.5" />
        <circle cx="476" cy="154" r="4" fill="#6B9BF2" />

        {/* Minimalist geometric plane silhouette on arc */}
        <g transform="translate(384, 88) rotate(14)">
          <path
            d="M0 7L22 0L16 14L11 9.5L4 12.5L6.5 7.5L0 7Z"
            fill="#4278DF"
          />
        </g>
      </g>

      {/* Floating minimalist academic/travel UI cards (abstract, no fake official text) */}
      <g filter="url(#illuSoftShadow)" className="welcome-illustration__float-delayed">
        {/* Left card: stylized document checklist lines */}
        <rect x="46" y="220" width="96" height="64" rx="14" fill="#FFFFFF" stroke="#DCE7FF" strokeWidth="1.2" />
        <circle cx="67" cy="241" r="7" fill="#EAF1FF" />
        <path d="M64 241L66.2 243.2L70.5 238.8" stroke="#3B71D8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="81" y="237" width="46" height="6" rx="3" fill="#CFDFFF" />
        <rect x="60" y="256" width="67" height="5" rx="2.5" fill="#ECE8FF" />
        <rect x="60" y="267" width="50" height="5" rx="2.5" fill="#E6EEFF" />

        {/* Right card: stylized academic cap / globe badge */}
        <rect x="424" y="198" width="90" height="64" rx="14" fill="#FFFFFF" stroke="#E4DCFF" strokeWidth="1.2" />
        <path d="M469 214L488 222L469 230L450 222L469 214Z" fill="#7C68E2" />
        <path d="M457 225.5V233.5C457 236 462.4 238.5 469 238.5C475.6 238.5 481 236 481 233.5V225.5" stroke="#7C68E2" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="444" y="247" width="50" height="5" rx="2.5" fill="#DFD7FF" />
      </g>

      {/* Ground shadow ellipse */}
      <ellipse cx="282" cy="366" rx="188" ry="16" fill="#DCE6FF" opacity="0.65" />

      {/* Student 1 (Left - University student with folder/tablet & backpack strap) */}
      <g>
        {/* Legs */}
        <rect x="166" y="302" width="13" height="56" rx="6.5" fill="#2A3A68" />
        <rect x="186" y="302" width="13" height="56" rx="6.5" fill="#1F2C52" />
        {/* Shoes */}
        <rect x="163" y="352" width="20" height="8" rx="4" fill="#FFFFFF" stroke="#CBD9FA" strokeWidth="1.2" />
        <rect x="184" y="352" width="20" height="8" rx="4" fill="#FFFFFF" stroke="#CBD9FA" strokeWidth="1.2" />

        {/* Backpack silhouette behind torso */}
        <rect x="148" y="226" width="22" height="52" rx="10" fill="#7C68E2" />

        {/* Jacket / Torso */}
        <path
          d="M158 228C158 216 168 208 182 208C196 208 206 216 206 228L210 306H155L158 228Z"
          fill="url(#illuCoatBlue)"
        />
        {/* Inner shirt collar */}
        <path d="M174 208H190L182 224L174 208Z" fill="#FFFFFF" />

        {/* Head & Hair */}
        <rect x="176" y="195" width="12" height="15" rx="6" fill="#E8B99D" />
        <circle cx="182" cy="180" r="18" fill="#F1C7AD" />
        <path
          d="M164 179C164 166 173 159 184 159C194 159 201 166 200 177C195 172 188 170 180 171C172 172 167 175 164 179Z"
          fill="#232D4B"
        />

        {/* Arm holding sleek tablet/academic folder */}
        <path
          d="M198 224L224 252L212 262L190 238"
          fill="#4278DF"
        />
        <rect x="206" y="242" width="32" height="24" rx="5" transform="rotate(-12 206 242)" fill="#FFFFFF" stroke="#B7CEFF" strokeWidth="1.5" />
        <rect x="212" y="248" width="18" height="3.5" rx="1.75" transform="rotate(-12 212 248)" fill="#7C68E2" />
        <rect x="213.5" y="255" width="14" height="3" rx="1.5" transform="rotate(-12 213.5 255)" fill="#CFDFFF" />
      </g>

      {/* Student 2 (Right - University student with travel carry-on & notebook) */}
      <g>
        {/* Sleek travel suitcase beside student */}
        <rect x="414" y="274" width="38" height="74" rx="10" fill="#FFFFFF" stroke="#C5D6FF" strokeWidth="1.8" />
        <rect x="421" y="285" width="24" height="5" rx="2.5" fill="#E3DCFF" />
        <rect x="421" y="295" width="16" height="4" rx="2" fill="#D5E2FF" />
        <path d="M427 274V254C427 251.8 428.8 250 431 250H435C437.2 250 439 251.8 439 254V274" stroke="#7C68E2" strokeWidth="2.2" />
        <circle cx="423" cy="352" r="4" fill="#465375" />
        <circle cx="443" cy="352" r="4" fill="#465375" />

        {/* Legs */}
        <rect x="357" y="302" width="13" height="56" rx="6.5" fill="#2A3A68" />
        <rect x="377" y="302" width="13" height="56" rx="6.5" fill="#1F2C52" />
        {/* Shoes */}
        <rect x="353" y="352" width="20" height="8" rx="4" fill="#FFFFFF" stroke="#D8CEFF" strokeWidth="1.2" />
        <rect x="375" y="352" width="20" height="8" rx="4" fill="#FFFFFF" stroke="#D8CEFF" strokeWidth="1.2" />

        {/* Coat / Torso */}
        <path
          d="M349 230C349 218 359 210 373 210C387 210 397 218 397 230L402 306H346L349 230Z"
          fill="url(#illuCoatLav)"
        />
        <path d="M365 210H381L373 226L365 210Z" fill="#FFFFFF" />

        {/* Head & Hair */}
        <rect x="367" y="197" width="12" height="15" rx="6" fill="#C98F70" />
        <circle cx="373" cy="182" r="18" fill="#D89E7E" />
        <path
          d="M353 184C353 167 362 158 374 158C386 158 394 168 394 184C394 192 392 199 389 204C388 192 385 182 379 177C372 173 362 175 353 184Z"
          fill="#1F2742"
        />

        {/* Arm holding notebook */}
        <path d="M352 226L328 256L341 265L360 241" fill="#7C68E2" />
        <rect x="316" y="246" width="28" height="34" rx="5" transform="rotate(10 316 246)" fill="#EFF4FF" stroke="#8CAEEB" strokeWidth="1.5" />
        <rect x="322" y="255" width="15" height="3.5" rx="1.75" transform="rotate(10 322 255)" fill="#4278DF" />
      </g>
    </svg>
  );
}
