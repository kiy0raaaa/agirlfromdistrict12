import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Skills from './pages/Skills'
import ArenaRecord from './pages/ArenaRecord'
import OffDuty from './pages/OffDuty'
import SealedRecords from './pages/SealedRecords'
import Parachute from './pages/Parachute'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/arena-record" element={<ArenaRecord />} />
        <Route path="/off-duty" element={<OffDuty />} />
        <Route path="/sealed-records" element={<SealedRecords />} />
        <Route path="/parachute" element={<Parachute />} />
      </Route>
    </Routes>
  )
}