import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

 import Services from './Components/Services';
 import HomePage from './Components/HomePage';
 import About from './Components/About';
import Contact from './Components/Contact';
import Projects from './Components/Projects';
import Plumbing from './Components/Services/Plumbing';
 import AirConditioning from './Components/Services/AirConditioning';
 import GeneralMaintenance from './Components/Services/GeneralMaintenance';
 import GeneralRepairs from './Components/Services/GeneralRepairs';
 import Remodeling from './Components/Services/Remodelling';
import Heating from './Components/Services/Heating';
import RefundPolicy from './Components/RefundPolicy';
import Privacy from './Components/PrivacyStatement';
import TermsOfService from './Components/TermsOfService';


 function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage/>} /> 
          <Route path="/Services" element={<Services/>} /> 
        <Route path="/About" element={<About/>} />
        <Route path="/Contact" element={<Contact/>} /> 
         <Route path="/Projects" element={<Projects/>} /> 
       <Route path="/Services/Plumbing" element={<Plumbing/>} /> 
          <Route path="/Services/air-conditioning" element={<AirConditioning/>} /> 
           <Route path="/Services/general-maintenance" element={<GeneralMaintenance/>} /> 
            <Route path="/Services/general-repairs" element={<GeneralRepairs/>} /> 
             <Route path="/Services/remodeling" element={<Remodeling/>} /> 
             <Route path="/Services/Heating" element={<Heating/>} /> 
             <Route path="/refund-policy" element={<RefundPolicy/>} /> 
             <Route path="/Privacy" element={<Privacy/>} /> 
             <Route path="/terms" element={<TermsOfService/>} /> 
//       
       </Routes>
     </BrowserRouter>
  );
 }

 export default App;