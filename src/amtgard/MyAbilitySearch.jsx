/* eslint-disable react/prop-types */
import Modal from './Modal'
//import AbilityModal from './AbilityModal'
//import useToggle from './hooks/useToggle'
import { useState } from 'react'

const MyAbilitySearch = ({ results }) => {
  //const { on, toggler } = useToggle(false)
  const [ability, setAbility] = useState({ show: false, id: null })
  const [modal, setModal] = useState({ show: false, requestedModalId: 0 })

  const handleClick = (abilityid) => {
    console.log('id=' + abilityid)
    console.log('abilityid=' + ability.id)
    setAbility({ show: true, id: abilityid })
    //toggler()
    console.log('abilityid=' + ability.id)
  }

  const handleOpenModal = (id) => {
    console.log('handleOpenModal id=' + id)
    setModal({ show: true, requestedModalId: id })
  }

  const handleCloseModal = () => {
    setModal({ show: false })
  }

  //console.log(results)
  if (results.map && results.length > 0) {
    return (
      <>
        {/* {on && <AbilityModal toggler={toggler} ability={ability} />} */}

        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Effect</th>
            </tr>
          </thead>
          <tbody>
            {results.map((ability) => {
              return (
                <>
                  <tr key={ability.id}>
                    <td width="150">
                      <a onClick={() => handleClick(ability.id)}>
                        {ability.name}
                      </a>
                      <button onClick={() => handleOpenModal(ability.id)}>
                        Button 1
                      </button>
                      {modal.show && modal.requestedModalId === ability.id && (
                        <Modal
                          closeModal={handleCloseModal}
                          ability="test"
                        ></Modal>
                      )}
                    </td>
                    <td>{ability.effect}</td>
                  </tr>
                </>
              )
            })}
          </tbody>
        </table>
      </>
    )
  }
}

export default MyAbilitySearch
