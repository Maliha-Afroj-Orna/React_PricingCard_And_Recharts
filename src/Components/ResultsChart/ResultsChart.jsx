import React from 'react';
import { Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';

const resultData = [
  { "id": 1, "name": "Ayaan Rahman", "physics": 78, "chemistry": 82, "math": 90 },
  { "id": 2, "name": "Nusrat Jahan", "physics": 65, "chemistry": 70, "math": 72 },
  { "id": 3, "name": "Fahim Ahmed", "physics": 88, "chemistry": 91, "math": 85 },
  { "id": 4, "name": "Tanjim Hasan", "physics": 55, "chemistry": 60, "math": 58 },
  { "id": 5, "name": "Mehjabin Islam", "physics": 92, "chemistry": 89, "math": 95 },
  { "id": 6, "name": "Siam Hossain", "physics": 74, "chemistry": 76, "math": 80 },
  { "id": 7, "name": "Tasnim Akter", "physics": 81, "chemistry": 79, "math": 84 },
  { "id": 8, "name": "Rafsan Karim", "physics": 67, "chemistry": 73, "math": 69 },
  { "id": 9, "name": "Jannat Chowdhury", "physics": 90, "chemistry": 88, "math": 93 },
  { "id": 10, "name": "Imran Mahmud", "physics": 60, "chemistry": 65, "math": 62 }
]

const ResultsChart = () => {
    return (
        <div className='my-20 mx-auto'>
            <LineChart width={1400} height={500} responsive data={resultData}>
                <XAxis dataKey={"name"}></XAxis>
                <YAxis></YAxis>
                <Line dataKey="math" stroke="red"></Line>
                <Line dataKey={"chemistry"} stroke="blue"></Line>
                <Line dataKey={"physics"} stroke="yellow"></Line>
                <Tooltip></Tooltip>
            </LineChart>
        </div>
    );
};

export default ResultsChart;