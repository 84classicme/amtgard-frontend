import { useState, useEffect } from 'react'
const url = 'http://localhost:8080/amtgard/classes/'

const FetchData = () => {
  const [classes, setClasses] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url)
        const classes = await response.json()
        setClasses(classes)
      } catch (error) {
        console.log(error)
      }
    }
    fetchData()
  }, [])
  return (
    <section>
      <h3>Amtgard Classes</h3>
      <select name="classes" id="classes">
        {classes.map((aclass) => {
          return (
            <option value={aclass.id} key={aclass.id}>
              {aclass.name}
            </option>
          )
          // return (
          //   <table key={id} border="1" width="500">
          //     <tr>
          //       <td>Name</td>
          //       <td>{name}</td>
          //     </tr>
          //     <tr>
          //       <td>Sash Color</td>
          //       <td>{sash}</td>
          //     </tr>
          //     <tr>
          //       <td>Type</td>
          //       <td>{type}</td>
          //     </tr>
          //     <tr>
          //       <td>Traits</td>
          //       <td>{traits}</td>
          //     </tr>
          //     <tr>
          //       <td>Armor</td>
          //       <td>{armor}</td>
          //     </tr>
          //     <tr>
          //       <td>Shields</td>
          //       <td>{shields}</td>
          //     </tr>
          //     <tr>
          //       <td>Weapons</td>
          //       <td>{weapons}</td>
          //     </tr>
          //     <tr>
          //       <td>Note</td>
          //       <td>{note}</td>
          //     </tr>
          //   </table>
          // )
        })}
      </select>
    </section>
  )
}
export default FetchData
