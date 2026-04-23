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
    <main>
      <div className="content">
        <div className="area-busca">
          <h1>Busque seu Pokemon!</h1>
          <input type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="digite um pokemon"
          />
          <button onClick={() => setBusca(nome)}>Buscar</button>
        </div>
        {pokemon && (
          <div className="container">
            <h2>{pokemon.name}</h2>
            <img src={pokemon.sprites.other["official-artwork"].front_default} />
            <p>Peso: {pokemon.weight / 10} kg</p>
            <p>Altura: {pokemon.height * 10} cm</p>
          </div>
        )
        }
      </div>
    </main>
  )
}

export default App
