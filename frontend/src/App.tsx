import { useState } from 'react';
import './App.css'
import {Routes, Route} from "react-router";
import Home from "./pages/Home";
import Spreadsheet from "./pages/Spreadsheet";
import { Link } from "react-router";




function App() {
  const [internCount, setInternCount] = useState(0);
  const [respondCount, setRespondCount] = useState(0);
  return (
    <>
      <section>
        <header className = "banner">
          <h1>Internship Tracker</h1>
          <p>
            Paste in Internships Below
          </p>
        </header>
        
      </section>






      <Routes>
        <Route path="/" element={<Home 
                                  internCount={internCount} 
                                  setInternCount={setInternCount} 
                                  respondCount={respondCount} 
                                  setRespondCount={setRespondCount}
                                  />} 
        />
        <Route path="/spreadsheet" element={<Spreadsheet
                                            internCount = {internCount}
                                            setInternCount={setInternCount} 
                                            respondCount={respondCount} 
                                            setRespondCount={setRespondCount}
                                            />} 
         />
        
      </Routes>





      <section id="next-steps">

        <div id="social">
          <h3>Look at my stats</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/spreadsheet">Spreadsheet</Link>
            </li>
            <li>
              <Link to="/form">Form</Link>
            </li>
            
          </ul>
        </div>
      </section>


    </>
  )
}

export default App
