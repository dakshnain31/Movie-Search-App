import { useState } from 'react'
import './App.css'

function App() {
  const [search, setSearch] = useState("")
const [Result, setResult] = useState(null)
const [loading, setLoading] = useState(false)
const [Error, setError] = useState("")
  async function searchMovie(e){
    e.preventDefault();
    let apikey="b62aff42"
   let url = 
   `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`
  try{
const res= await fetch(url);

if(!res.ok) throw new Error("Movie not Found");
const data = await res.json();
setResult(data);
console.log(data);

  }

  catch(err){
setError(err.message);
  }
  finally{
    setLoading(false);
  }
  }
  return (
    <>
      <div className='container'>
        <h1> movie search app</h1>
      <form onSubmit={searchMovie}>
        
        <input type='search' 
        value={search} onChange={(e)=>setSearch(e.target.value)}/>
        
        <button> Search </button>
      </form>
      <div className='movie-list'> 
       {Result && (
        <div> 
          {Result.Search.map((val)=>
          <div className='movie'> <img src={val.Poster} />
          <h2> {val.Title}</h2>  
          </div>)}
          </div> 
       )
       }
      </div>
      </div>
    </>
  )
}

export default App