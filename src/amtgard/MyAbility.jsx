/* eslint-disable react/prop-types */
const MyAbility = ({
  myability: {
    level,
    name,
    cost,
    max,
    frequency,
    incantation,
    materials,
    effect,
    limitations,
    note,
  },
}) => {
  return (
    <tr>
      <td>{level}</td>
      <td>{name}</td>
      <td>{frequency}</td>
      <td>{incantation}</td>
      <td>{materials}</td>
      <td>{effect}</td>
      <td>{limitations}</td>
    </tr>
  )
}
export default MyAbility
