import type { ReactNode } from "react";

// The little print on each type specimen uses that theme's actual ink colors.
function print(id: string): ReactNode {
  const ink = "var(--color-fg)";
  const second = "var(--color-accent-2)";
  const paper = "var(--color-bg)";
  const repeat = (n: number, draw: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => draw(i));
  switch (id) {
    case "paper":
      return <>
        {repeat(11, i => <ellipse key={i} cx="32" cy="16" rx="5.5" ry="15.5" transform={`rotate(${360 * i / 11} 32 32)`} />)}
        <circle cx="32" cy="32" r="10" fill={paper}/><circle cx="32" cy="32" r="7" fill={ink}/>
      </>;
    case "graphite":
      return repeat(4, i => <path key={i} d="M1 19 32 2l31 17-31 17Z" transform={`translate(0 ${i * 9})`} stroke={paper} strokeWidth={2.4} fill={i === 3 ? ink : "currentColor"}/>);
    case "aurora":
      return repeat(8, i => <ellipse key={i} cx="32" cy="32" rx="30" ry="14" transform={`rotate(${i * 22.5} 32 32)`} fill="none" stroke={i < 4 ? "currentColor" : second} strokeWidth="2.6" />);
    case "swiss":
      return <>
        <path d="M1 1h30v30H1zm32 32h30v30H33z" fill={ink}/><circle cx="48" cy="16" r="15"/><path d="M1 33v30h30z"/>
      </>;
    case "brutal":
      return <path d="M30 3h13l-3 18L54 8l8 10-16 10 17 3-3 12-18-5 11 15-11 7-9-17-5 18-12-4 7-16L7 52 1 41l17-8-16-4 4-12 16 7L12 8l11-6 7 17Z" stroke={ink} strokeWidth="2.5"/>;
    case "terminal":
      return <>
        <path d="M2 9h6v6h6v6h6v6h6v10h-6v6h-6v6H8v6H2V43h6v-6h6V27H8v-6H2Z"/><path d="M31 46h30v9H31z" fill={second}/>
      </>;
    case "noir":
      return <>
        <path d="M32 0Q32 31 1 32 32 33 32 64 33 33 63 32 33 31 32 0Z"/>
        <circle cx="32" cy="32" r="23" fill="none" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 8l48 48M8 56 56 8" stroke="currentColor"/>
      </>;
    case "moss":
      return <>
        <path d="M31 61Q-2 59 3 26q28 2 28 35Zm3-21Q24 4 61 2q4 29-27 38Z"/><path fill={second} d="M35 61q0-19 26-24-2 24-26 24Z"/>
      </>;
    case "clay":
      return <>
        {repeat(4, i => <circle key={i} cx="19" cy="19" r="17" transform={`rotate(${i * 90} 32 32)`} />)}
        <circle cx="32" cy="32" r="9" fill={ink}/><circle cx="28" cy="29" r="2.7" fill={paper}/>
      </>;
    default:
      return <>
        <path d="M6 2h52v6h5v48h-5v6H6v-6H1V8h5Z" stroke={ink} strokeWidth={2}/>
        <path fill={paper} d="M7 8h50v21H7zm0 24h50v24H7Z"/>
        <path fill={ink} d="M18 13h6v11h-6zm22 0h6v11h-6zM18 38h5v5h18v-5h5v7h-5v4H23v-4h-5Z"/>
      </>;
  }
}

export function ThemeMark({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" className="theme-mark" viewBox="0 0 64 64" fill="currentColor">
      {print(id.split("-custom-")[0])}
    </svg>
  );
}
