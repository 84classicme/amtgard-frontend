/* eslint-disable react/prop-types */

const MyClass = ({ myclass, myabilities }) => {
  if (myclass != undefined) {
    const { sash, type, traits, armor, shields, weapons, note } = myclass
    return (
      <>
        <div align="center">
          <table className="myclass" cellPadding="3" width="600">
            <tbody>
              <tr>
                <th align="right">Sash:</th>
                <td align="left">{sash}</td>
                <th align="right">Type:</th>
                <td align="left">{type}</td>
              </tr>
              <tr>
                <th align="right">Weapons: </th>
                <td align="left" colSpan="3">
                  {weapons}
                </td>
              </tr>
              <tr>
                <th width="25" align="right">
                  Armor:{' '}
                </th>
                <td align="left">{armor}</td>
                <th width="25" align="right">
                  Shields:
                </th>
                <td align="left">{shields}</td>
              </tr>
              <tr>
                <th align="right" colSpan="1">
                  Traits:
                </th>
                <td align="left" colSpan="3">
                  {traits}
                </td>
              </tr>
              <tr>
                <th width="150" align="right" colSpan="1">
                  Look the part:
                </th>
                <td align="left" colSpan="3">
                  {note}
                </td>
              </tr>
              <tr></tr>
            </tbody>
          </table>
        </div>

        <table border="1" width="1000" cellPadding="3">
          <tbody>
            <tr className="myclass">
              <th>Level</th>
              <th>Name</th>
              <th>Type</th>
              <th>School</th>
              <th>Frequency</th>
              <th>Incantation</th>
              <th>Materials</th>
              <th>Effect</th>
              <th>Limitations</th>
            </tr>
            {myabilities.map((ability) => {
              return (
                <tr key={ability.id} className="myclass">
                  <td>{ability.level}</td>
                  <td>{ability.name}</td>
                  <td>{ability.type}</td>
                  <td>{ability.school}</td>
                  <td>{ability.frequency}</td>
                  <td>{ability.incantation}</td>
                  <td>{ability.materials}</td>
                  <td>{ability.effect}</td>
                  <td>{ability.limitations}</td>
                </tr>
              )
              // return <MyAbility myability={ability} key={ability.id} />
            })}
          </tbody>
        </table>
      </>
    )
  }
}
export default MyClass
