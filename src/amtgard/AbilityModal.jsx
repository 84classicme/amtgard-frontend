/* eslint-disable react/prop-types */
import React from 'react'

const AbilityModal = (ability) => {
  console.log('ability=' + ability.id)
  return (
    <div className="static">
      <div className="fixed h-screen w-screen bg-black z-10 top-0 opacity-75"></div>
      {/** Just added */}
      <div className="fixed top-0 right-0 left-0 z-20 flex justify-center">
        <div className="mx-4 my-4 bg-black">
          <div className="flex justify-end">
            <button
              onClick={() => ability.show == false}
              className="border-2 text-red-900 px-2 m-2"
            >
              X
            </button>
          </div>
          Content {ability}
        </div>
      </div>
    </div>
  )
}

export default AbilityModal
