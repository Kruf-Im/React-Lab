import { useState } from 'react'
import ResultTable from './ResultTable.jsx';
import StandardDeviation from './StandardDeviation.jsx';
import './App.css'
import ResultCard from './ResultCard.jsx';

function App() {
  const data = [
        { name: "Степанченко Артем", result: 92, group:"224" },
        { name: "Шигимага Олександр", result: 78, group:"224" },
        { name: "Гавриленко Віталій", result: 65, group:"224" },
        { name: "Коваленко Станіслав", result: 95, group:"224" }
    ];
  const numbers = [5, 6, 9, 10, 12, 5];
  return (
    <div>
      <div className='card'>
        <ResultTable props={data}/>
      </div>
      <div className='card'>
        <StandardDeviation numbers={numbers}/>
      </div>
      {data.map((student)=>(
        <div className='card'>
          <ResultCard student={student}/>
        </div>
      ))}
    </div>
  )
}

export default App
