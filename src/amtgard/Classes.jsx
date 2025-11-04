import { useState, useEffect } from 'react'
import MyClass from './MyClass'
const url = 'http://localhost:8080/amtgard/classes/'

const Classes = () => {
  const [classes, setClasses] = useState([])
  const [myclass, setMyclass] = useState([])
  const [myabilities, setMyabilities] = useState([])

  const fetchAbilityData = async (aclass) => {
    if (aclass != null) {
      try {
        const abilitiesurl = url + aclass.name
        const response = await fetch(abilitiesurl)
        const abilities = await response.json()
        console.log('fetchAbilityData url=' + abilitiesurl)
        setMyabilities(abilities)
      } catch (error) {
        console.log(error)
      }
    }
  }

  useEffect(() => {
    console.log('FetchData useEffect')
    const fetchClassData = async () => {
      try {
        const response = await fetch(url)
        const classes = await response.json()
        setClasses(classes)
      } catch (error) {
        console.log(error)
      }
    }
    fetchClassData()
    setMyclass()
  }, [])

  const handleChange = (event) => {
    console.log('FetchData handleChange')
    if (event.target.value != '0') {
      setMyclass(classes[event.target.value - 1])
      fetchAbilityData(classes[event.target.value - 1])
      setMyabilities(myabilities)
    } else {
      setMyabilities([])
      setMyclass()
    }
  }
  return (
    <section>
      <h3>Amtgard Classes</h3>
      <select name="classes" id="classes" onChange={handleChange}>
        <option value="0">--Choose a class--</option>
        {classes.map((aclass) => {
          return (
            <option value={aclass.id} key={aclass.id}>
              {aclass.name}
            </option>
          )
        })}
      </select>
      <div id="myclass">
        <MyClass myclass={myclass} myabilities={myabilities} />
      </div>
    </section>
  )
}
export default Classes
