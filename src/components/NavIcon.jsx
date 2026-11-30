// =============================================================================
// NavIcon – icone SVG del sito
// -----------------------------------------------------------------------------
// I disegni vengono da Tabler Icons (licenza MIT). Invece di installare una
// libreria, i percorsi SVG delle icone usate sono copiati qui.
// Uso: <NavIcon name="trash" className="btn-icon" />
// =============================================================================

// Ogni icona è un array di percorsi SVG: il valore "d" di uno o più elementi <path>.
// Per aggiungere un'icona basta copiare i suoi percorsi da tabler.io/icons.
const ICON_PATHS = {
  database: [
    'M12 6m-8 0a8 3 0 1 0 16 0a8 3 0 1 0 -16 0',
    'M4 6v6a8 3 0 0 0 16 0v-6',
    'M4 12v6a8 3 0 0 0 16 0v-6',
  ],
  users: [
    'M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
    'M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2',
    'M16 3.13a4 4 0 0 1 0 7.75',
    'M21 21v-2a4 4 0 0 0 -3 -3.85',
  ],
  compare: ['M21 17l-18 0', 'M6 10l-3 -3l3 -3', 'M3 7l18 0', 'M18 20l3 -3l-3 -3'],
  swords: [
    'M21 3v5l-11 9l-4 4l-3 -3l4 -4l9 -11z',
    'M5 13l6 6',
    'M14.32 17.32l3.68 3.68l3 -3l-3.365 -3.365',
    'M10 5.5l-2 -2.5h-5v5l3 2.5',
  ],
  upload: ['M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2', 'M7 9l5 -5l5 5', 'M12 4l0 12'],
  download: ['M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2', 'M7 11l5 5l5 -5', 'M12 4l0 12'],
  trash: [
    'M4 7l16 0',
    'M10 11l0 6',
    'M14 11l0 6',
    'M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12',
    'M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3',
  ],
  edit: [
    'M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1',
    'M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z',
    'M16 5l3 3',
  ],
  plus: ['M12 5l0 14', 'M5 12l14 0'],
  check: ['M5 12l5 5l10 -10'],
  chevronDown: ['M6 9l6 6l6 -6'],
  arrowRight: ['M5 12l14 0', 'M13 18l6 -6', 'M13 6l6 6'],
  x: ['M18 6l-12 12', 'M6 6l12 12'],
  menu: ['M4 6l16 0', 'M4 12l16 0', 'M4 18l16 0'],
  news: [
    'M16 6h3a1 1 0 0 1 1 1v11a2 2 0 0 1 -4 0v-13a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1v12a3 3 0 0 0 3 3h11',
    'M8 8l4 0',
    'M8 12l4 0',
    'M8 16l4 0',
  ],
  external: [
    'M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6',
    'M11 13l9 -9',
    'M15 4h5v5',
  ],
  github: [
    'M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5',
  ],
  replace: ['M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4', 'M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4'],
  search: ['M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', 'M21 21l-6 -6'],
}

// Props:
//   - name: nome dell'icona, una delle chiavi di ICON_PATHS
//   - className: classe CSS che ne decide la dimensione (di default "nav-icon", 18px)
function NavIcon({ name, className = 'nav-icon' }) {
  // Le icone Tabler sono disegnate su una griglia 24x24 (viewBox) con linee spesse 2.
  // stroke="currentColor" fa prendere all'icona il colore del testo intorno,
  // così cambia colore insieme al pulsante o al link che la contiene.
  // aria-hidden nasconde l'icona agli screen reader, perché è solo decorativa.
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Un <path> per ogni percorso dell'icona; il percorso stesso fa da key */}
      {ICON_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export default NavIcon
