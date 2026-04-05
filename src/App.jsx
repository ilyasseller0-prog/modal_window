import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 const [open, setOpen] = useState (false);

  return (
    <>
       <div className="App">
      <button onClick ={() => setOpen(true)} className="open-modal-btn"> Открыть окно</button>
      {open &&
      (
      <div className={`overlay animated ${open ? 'show' : ''}`}>
        
        <div className="modal">
          
          <svg onClick ={ () => setOpen(false)} height="560" viewBox="0 0 200 200" width="480">
            <title />
            <path d="M114,100l49-49a9.9,9.9,0,0,0-14-14L100,86,51,37A9.9,9.9,0,0,0,37,51l49,49L37,149a9.9,9.9,0,0,0,14,14l49-49,49,49a9.9,9.9,0,0,0,14-14Z" />
          </svg>
          <img src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExNGZsMGMybTRyeDU0OTU5OGh3NWdtYnprcmFteWdrdW13MTBmb21vaiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/OfXKySrn0Ej4s/giphy.gif" />
        </div>
      </div> 
      )
    }
    </div>
  
    </>
  )
}

export default App
