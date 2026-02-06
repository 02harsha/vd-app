import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import PatientCaseFile from './components/PatientCaseFile'
import ChiefComplaint from './components/ChiefComplaint'
import Symptoms from './components/Symptoms'
import Assessment from './components/Assessment'
import FinalRecommendation from './components/FinalRecommendation'
import RejectionScreen from './components/RejectionScreen'
import CaseClosed from './components/CaseClosed'

function App() {
  return (
    <Routes>
      <Route path="/" element={<PatientCaseFile />} />
      <Route path="/chief-complaint" element={<ChiefComplaint />} />
      <Route path="/symptoms" element={<Symptoms />} />
      <Route path="/assessment" element={<Assessment />} />
      <Route path="/recommendation" element={<FinalRecommendation />} />
      <Route path="/rejection" element={<RejectionScreen />} />
      <Route path="/case-closed" element={<CaseClosed />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
