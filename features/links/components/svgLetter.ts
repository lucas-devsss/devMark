export function getLetterSvg(name: string) {
  const letter = (name?.trim()?.[0] || "?").toUpperCase();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#2563eb" />
      <text
        x="50"
        y="50"
        font-family="sans-serif"
        font-size="50"
        font-weight="bold"
        fill="#ffffff"
        text-anchor="middle"
        dominant-baseline="central"
      >
        ${letter}
      </text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
