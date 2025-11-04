//import { useEffect } from 'react'
import { useState } from 'react'

const url = 'http://localhost:8080/amtgard/classes/'

function Modal(props) {
  const [myability, setMyability] = useState([])

  const fetchClassData = async (name) => {
    try {
      console.log(name)
      const response = await fetch(url)
      const classes = await response.json()
      setMyability(classes)
    } catch (error) {
      console.log(error)
    }
  }

  // useEffect(() => {
  //   console.log('Modal useEffect')

  //   fetchClassData()
  // }, [])
  fetchClassData(props.ability)

  return (
    <div className="modal-container">
      <div className="modal">
        <button className="btn btn--close" onClick={() => props.closeModal()}>
          X
        </button>
        {myability.map((ability) => {
          return (
            <tr key={ability.id} className="myclass">
              <td>{ability.name}</td>
            </tr>
          )
          // return <MyAbility myability={ability} key={ability.id} />
        })}
      </div>
    </div>
  )
}

export default Modal
