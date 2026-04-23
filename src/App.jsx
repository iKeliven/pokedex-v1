import './App.css'
import { useEffect, useState } from "react"

function App() {
  const [nome, setNome] = useState("");
  const [busca, setBusca] = useState("pikachu");
  const [pokemon, setPokemon] = useState(null);


  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${busca}`)
      .then((res) => res.json())
      .then((data) => setPokemon(data))
  }, [busca])

  return (
    <>
      <input type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="digite um pokemon"
      />
      <button onClick={() => setBusca(nome)}>Buscar</button>

      {pokemon && (
        <div>
          <h2>{pokemon.name}</h2>
          <img src={pokemon.sprites.front_default} alt="" />
          <p>peso: {pokemon.weight} </p>
          <p>Altura: {pokemon.height}</p>
        </div>
      )
      }
    </>
  )
}

export default App
