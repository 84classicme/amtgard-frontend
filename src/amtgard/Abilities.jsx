import { useState } from 'react'
import MyAbilitySearch from './MyAbilitySearch'

const Abilities = () => {
  const [keyword, setKeyword] = useState('')
  const [results, setResults] = useState('')

  const url = 'http://localhost:8080/amtgard/abilities?keyword='

  const searchAbilities = async (phrase) => {
    if (phrase != null) {
      try {
        const abilitiesurl = url + phrase
        const response = await fetch(abilitiesurl)
        const newresults = await response.json()
        console.log('searchAbilities url=' + abilitiesurl)
        console.log('newresults.size=' + newresults.length)
        if (newresults.length > 0) {
          console.log('setting new results')
          setResults(newresults)
        }
      } catch (error) {
        console.log(error)
      }
      console.log('results.size=' + results.length)
    }
  }

  const handleChange = (event) => {
    setKeyword(event.target.value)
  }
  const handleClick = () => {
    console.log(keyword)
    if (keyword.length > 0) {
      searchAbilities(keyword)
    } else {
      setResults([])
    }
  }

  return (
    <section>
      <h3>Search Abilities by Name</h3>
      <input type="text" name="keywords" onBlur={handleChange}></input>
      <button type="submit" onClick={handleClick}>
        Search
      </button>
      <div id="myclass">
        <MyAbilitySearch results={results} />
      </div>
    </section>
  )
}

export default Abilities
