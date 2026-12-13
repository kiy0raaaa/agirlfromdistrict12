import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import TrainingScores from './pages/TrainingScores'
import ArenaRecord from './pages/ArenaRecord'
import PanemToday from './pages/PanemToday'
import SealedRecords from './pages/SealedRecords'
import Parachute from './pages/Parachute'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/training-scores" element={<TrainingScores />} />
        <Route path="/arena-record" element={<ArenaRecord />} />
        <Route path="/panem-today" element={<PanemToday />} />
        <Route path="/sealed-records" element={<SealedRecords />} />
        <Route path="/parachute" element={<Parachute />} />
      </Route>
    </Routes>
  )
}