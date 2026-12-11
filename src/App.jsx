import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './popUpMain.css'
import ScrollToTop from './pages/ScrollToTop'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from "react-hot-toast";
import Landing from './pages/Landing/Landing'
import Funding from './pages/Funding/Funding'
import Dashboard from './pages/Dashboard/Dashboard'
import CreateProposal from './pages/CreateProposal/CreateProposal'
import Documents from './pages/Documents/Documents'
import Governance from './pages/Governance/Governance'
import GovernanceHistory from './pages/GovernanceHistory/GovernanceHistory'
import ProjectDetail from './pages/ProjectDetail/ProjectDetail'
import ProjectLive from './pages/ProjectLive/ProjectLive'
import Projects from './pages/Projects/Projects'
import Research from './pages/Research/Research'
import ResearchDetailed from './pages/ResearchDetailed/ResearchDetailed'
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <ScrollToTop />
       <ToastContainer position="top-right" autoClose={3000} />

      <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/funding" element={<Funding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-proposal" element={<CreateProposal />} />
          <Route path="/create-proposal" element={<CreateProposal />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/governance" element={<Governance />} />
          <Route path="/governance-history" element={<GovernanceHistory />} />
          <Route path="/project-detail" element={<ProjectDetail />} />
          <Route path="/project-detail/:poolAddress" element={<ProjectDetail />} />
          <Route path="/project-live/:poolAddress" element={<ProjectLive />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/research" element={<Research />} />
          <Route path="/research-detailed" element={<ResearchDetailed />} />
          <Route path="/:id" element={<ResearchDetailed />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
