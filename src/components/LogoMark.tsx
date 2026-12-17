export const RED = 'M16 392V222C16 196 30 175 54 160L261 21C290 2 320 14 320 44V112C320 134 309 148 289 162L78 303C45 326 20 358 16 392Z';
export const BLUE = 'M16 402V455C16 480 26 494 42 505L102 545.7C114 553 127 547 127 535V477C127 456 138 437 157 425.7L248 364C262 354 269 343 269 326V265C269 245 252 238 233 247.7L144 307.7C124 321 106 312 106 285L78 304C42 328 18 362 16 402Z';

const LogoMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 336 564" aria-hidden className={className}>
    <path d={RED} fill="hsl(var(--ff-red))" />
    <path d={BLUE} fill="hsl(var(--ff-blue))" />
  </svg>
);

export default LogoMark;
