import { useEffect, useState } from 'react'
import countriesService from './services/countries'
import getWeather from './services/weather'

const CountryList = ({countries, handleShow}) => {
  if (countries.length > 10) {
    return <div>Too many results, narrow your search</div>
  }

  return (
    <ul>
      {countries.map((country) => {
        return (
          <div key={country.name.common}>
            <li>
              {country.name.common}
              <button onClick={()=>handleShow([country])}>Show</button>
            </li>
          </div>
        )
      })}
    </ul>
  );
}

const Country = ({country}) => {
  const [weather, setWeather] = useState('')

  useEffect(() => {
    getWeather(...country.capitalInfo.latlng)
      .then((data) => {
        setWeather(data)
      })
  }, [])

  console.log(weather)
  console.log(country)
  return (
    <>
      <h1>{country.name.common}</h1>
      <div>
        <p>Capital {country.capital[0]}</p>
        <p>Area {country.area}</p>
      </div>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map(v => {
          return <li key={v}>{v}</li>
        })}
      </ul>
      <img src={country.flags.png}/>
      {weather ? (
        <>
          <h3>Weather in {country.capital[0]}</h3>
          <p>Temperature {weather.main.temp} Celsius</p>
          <img src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`} />
          <p>Wind {weather.wind.speed} m/s</p>
        </>
        ) : null
      }
    </>
  )
}

const App = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState('');
  const [matchedCountries, setMatchedCountries] = useState([])

  useEffect(() => {
    countriesService.getAll()
    .then(res => {
      setCountries(res)
    })
  }, [])

  const handleSearch = e => {
    if (e.target.value === '') {
      setSearch('')
      setMatchedCountries([])
      
    } else {
      setSearch(e.target.value)
      setMatchedCountries(countries.filter(c => c.name.common.includes(e.target.value)))
    }
  }
  return (
    <>
      find countries: <input type="text" onChange={handleSearch} value={search} />
      { matchedCountries.length === 0 ? null : matchedCountries.length > 1 ?
        <CountryList countries={ matchedCountries } handleShow={setMatchedCountries} />
        : <Country country={matchedCountries[0]}/>
      }
    </>
  )
}

export default App