import { Suspense } from "react";
import "./App.css";
import DaisyNav from "./Components/DaisyNav/DaisyNav";
import Navbar from "./Components/Navbar/Navbar";
import PricingOptions from "./Components/PricingOptions/PricingOptions";
import ResultsChart from "./Components/ResultsChart/ResultsChart";
import axios from "axios";
import MarksChartAxios from "./Components/MarksChartAxios/MarksChartAxios";

const pricingPromise = fetch('pricingData.json').then(res => res.json());
// axios
const marksPromise = axios.get('marksData.json');

function App() {
  return (
    <>
      <header>
        <Navbar></Navbar>
        {/* <DaisyNav></DaisyNav> */}
      </header>
      <main>
        {/* pricing card */}
        <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>

        {/* results chart */}
        <ResultsChart></ResultsChart>

        {/* marks chart axios */}
        <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
          <MarksChartAxios marksPromise={marksPromise}></MarksChartAxios>
        </Suspense>
      </main>
    </>
  );
}

export default App;
