// Le 5 celle con le statistiche di un trait, una skill o un'ultimate
function StatCells({ item }) {
  return (
    <>
      <td>{item?.dmg ?? '-'}</td>
      <td>{item?.energy ?? '-'}</td>
      <td>{item?.cd ?? '-'}</td>
      <td>{item?.tags?.length ? item.tags.join(', ') : '-'}</td>
      <td>{item?.descriptor ?? '-'}</td>
    </>
  )
}

export default StatCells
