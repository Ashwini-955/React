import viteLogo from "/vite.svg";
import "./App.css";
import CoreConcepts from "./components/CoreConcept/CoreConcepts.jsx";
import Header from "./components/Header/Header.jsx";
import Examples from "./components/Examples/Examples.jsx";

function App() {
  
  return (
    <div>
      <img src={viteLogo} className="logo" alt="Vite logo" />

      <Header />

      <main>
        {/* Core Concepts */}
        <CoreConcepts/>

        {/* Tabs */}
        <Examples/>
      </main>
    </div>
  );
}

export default App;
