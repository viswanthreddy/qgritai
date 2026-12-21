// Vector wordmark based on the supplied QGRITAI artwork.
export function Brand() {
  return (
    <span className="brand" role="img" aria-label="QGritAI">
      <span className="brand-mark">
        <svg viewBox="0 0 160 160" aria-hidden="true">
          <path fill="currentColor" fillRule="evenodd" d="M80 44.5a35.5 35.5 0 1 0 0 71q4 0 8-1l9 12h20l-15-19a35.5 35.5 0 0 0-22-63ZM80 60c24 0 24 40 0 40s-24-40 0-40Z"/>
        </svg>
      </span>
      <svg viewBox="0 0 338 70" fill="currentColor" aria-hidden="true">
        <path d="M67 22H48C42 11 17 11 17 35s27 26 33 7H33V30H67v10C63 80 0 81 0 35 0-6 54-12 67 22Z"/>
        <path fillRule="evenodd" d="M82 2h27c29 0 31 35 10 41l16 26h-19l-14-25h-4v25H82Zm16 14v16h10c12 0 12-16 0-16Z"/>
        <path d="M150 2h16v67h-16zM180 2h52v14h-18v53h-16V16h-18Z"/>
        <path className="brand-ai" fillRule="evenodd" d="M241 69 265 2h19l24 67h-17l-4-12h-25l-4 12Zm25-25h17l-8.5-25ZM322 2h16v67h-16Z"/>
      </svg>
    </span>
  );
}
