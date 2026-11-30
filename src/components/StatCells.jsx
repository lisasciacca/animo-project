// =============================================================================
// StatCells – le 5 celle con le statistiche di un'abilità
// -----------------------------------------------------------------------------
// Usato nelle righe Trait, Skill e Ultimate della tabella di una squadra.
// Props:
//   - item: il trait, la skill o l'ultimate da mostrare (può mancare)
// =============================================================================
function StatCells({ item }) {
  // Il Fragment (<>...</>) raggruppa le celle senza aggiungere un elemento in più:
  // le 5 <td> finiscono direttamente dentro la <tr> del componente padre.
  // Se un valore manca (item?.dmg è undefined) si mostra "-".
  return (
    <>
      <td>{item?.dmg ?? '-'}</td>
      <td>{item?.energy ?? '-'}</td>
      <td>{item?.cd ?? '-'}</td>
      {/* I tag sono un array: si uniscono in un testo separato da virgole */}
      <td>{item?.tags?.length ? item.tags.join(', ') : '-'}</td>
      <td>{item?.descriptor ?? '-'}</td>
    </>
  )
}

export default StatCells
