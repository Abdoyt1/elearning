import About from "./Components/About";
import Header from "./Components/Header";
import Quality from "./Components/Quality";
import StatsSection from "./Components/State";
import CoursesSection from "./Components/CoursesSection";
import { Route, Routes } from "react-router-dom";
import Equipe from "./Components/Equipe";
import Blog from "./Components/Blog";
import Navbar from "./Components/Navbar";
import VideoGallery from "./Components/VideoGallery";
import Feature from "./Components/feature";
import Support from "./Components/support";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Students from "./Components/Students";
import Test from "./Components/test";
import Connexion from "./Components/Connexion";
import VoirCours from "./Components/VoirCours";
import SupprimerCours from "./Components/deleteCours";
import ModifierCours from "./Components/ModifierCours";
import ToLaravel from "./Components/toLaravel";
import ToPython from "./Components/toPython";
import AjouterCours from "./Components/addCours";
import DetailCours from "./Components/DetailsCours";
import Inscription from "./Components/inscription";
import Register from "./Components/inscription";
import Login from "./Components/Connexion";
import ForgotPassword from "./Components/forgotPassword";
import Dashboard from "./Components/dashboard";
function App() {
  return (
    <div className="App">
      <Routes>
      <Route path="/" element={
        <div>
        <Header/>
        <StatsSection/>
        <CoursesSection/>
        <VideoGallery/>
        <Feature/>
        <Support/>
        <Contact/>
        <Students/>
        <Footer/>
                </div>
        }/>
        <Route path="/VoirCours" element={<VoirCours/>}/>
      <Route path="/Blog" element={
        <div>
          <Blog/>
        </div>
      }/>
      <Route path="/About" element={
        <div>
          <About/>
          <Quality/>
        </div>
      }/>
      <Route path="/Blog" element={<Blog/>}/>
      <Route path="/Equipe" element={<Equipe/>}/>
      <Route path="/add" element={<AjouterCours/>}/>
      <Route path="/delete" element={<SupprimerCours/>}/>
      <Route path="/update" element={<ModifierCours/>}/>
      <Route path="/toLaravel" element={<ToLaravel/>}/>
      <Route path="/toPython" element={<ToPython/>}/>
      <Route path="/cours/:id" element={<DetailCours/>} />
      <Route path="/connect" element={<Login/>} />
      <Route path="/reset" element={<Register/>} />
      <Route path="/dashboard" element={<Dashboard/>} />
      </Routes>
    </div>
  );
}

export default App;