// =============================================================================
// pagesConfig.js – elenco delle pagine del sito
// -----------------------------------------------------------------------------
// Per ogni pagina: id (usato dallo stato currentPage in App.jsx), nome mostrato
// nell'header, nome dell'icona (definita in NavIcon.jsx) e descrizione mostrata
// sotto il titolo della pagina.
// Per cambiare il nome o la descrizione di una pagina basta modificarli qui.
// =============================================================================
const PAGES = [
  {
    id: 'page-1',
    label: 'Database',
    icon: 'database',
    description: 'Create, edit or import your Aniimo. Everything is saved in this browser.',
  },
  {
    id: 'page-2',
    label: 'Squad',
    icon: 'users',
    description:
      'Build a 4-slot squad: filter by element and role, then choose each Aniimo and its skills.',
  },
  {
    id: 'page-3',
    label: 'Compare',
    icon: 'compare',
    description: 'Build two squads side by side to compare their traits, skills and stats.',
  },
  {
    id: 'page-4',
    label: 'Raid',
    icon: 'swords',
    description:
      'Prepare up to 4 teams for a raid. Confirm a team to save it, and edit it whenever you want.',
  },
]

export default PAGES
