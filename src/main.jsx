import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import Exercise from "./latihan/Exercise.jsx";
import AtomButton from "./latihan/atoms/AtomButton.jsx";
import AtomInput from "./latihan/atoms/AtomInput.jsx";
import AtomLabel from "./latihan/atoms/AtomLabel.jsx";
import AtomCard from "./latihan/atoms/AtomCard.jsx";
import MoleculeFormField from "./latihan/molecules/MoleculeFormField.jsx";
import OrganismLoginPanel from "./latihan/organisms/OrganismLoginPanel.jsx";
import TemplateCenter from "./latihan/templates/TemplateCenter.jsx";
import PageLogin from "./latihan/pages/PageLogin.jsx";
import PageRegister from "./latihan/pages/PageRegister.jsx";




createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/*
    <AtomLabel />
    <AtomInput />
    <AtomButton />
    <AtomCard />
    <MoleculeFormField />
    <OrganismLoginForm />
    <Exercise />
    <OrganismLoginPanel />
    <TemplateCenter />
    <PageLogin />
    <PageRegister />
    */}
    <App />
  </StrictMode>,
)
