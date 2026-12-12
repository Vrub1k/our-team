import Header from "./components/Header";
import "./App.css";
import About from "./components/About";
import Contacts from "./components/Contacts";
import TeamMeeting from "./components/TeamMeeting";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Team />
      <About />
      <TeamMeeting />
      <Contacts />
      <Footer />
    </>
  );
}

export default App;

import Hero from "./components/Hero";
import Team from "./components/Team";
