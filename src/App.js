import { useState } from "react"
import './App.css';
import Jatekter from './components/Jatekter';

function App() {
  /*  const lista = ["O", "X", " ", "X", " ", "X", " ", "X", " "] */
  /* állapotkezelés reacttal - useState hook-ok, statekkel kezeljük az állapotot
  */
  const [lista, setLista] = useState(["O", "X", " ", "X", " ", "X", " ", "X", " "])
  /* useState hook egy függvény, aminek a visszatérési értéke egy kételemű lista
  a lista első eleméek az értéke a változó, a második pedig 
  a változót beállító függvény
  a változó értékét mindig csak a beállítófüggvényén keresztül változtathatjuk meg. 
  */
  const [allapot,setAllpot] = useState( "X")
  const [lepes,setLepes] =useState(1)
  function katt(index) {
    const sl = [...lista]
    sl[index] = allapot
    let sa=allapot
    if (sa === "X") {
      setAllpot("O")
    } else {
       setAllpot("X")
    }
    setLista([...sl])
        /*  statek változtatása:
    1. elmentem az aktuális állapotot
    2. módosítom az elmentett változót
    3. frisítem a statet az új értékkel */
    let sv=lepes
    sv++
    setLepes(sv)
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Tic Tac Toe</h1>
      </header>
      <article>
        <Jatekter lista={lista} katt={katt} />
      </article>
{/**************************** 
ide irasd ki, hogy hányadik lépésnél tartunk, és hogy ki következik! 
*******************************/}
<p>A következő játékos: {allapot}</p>
<p>A {lepes}. lépésnél tartunk!</p>

    </div>
  );
}

export default App;
