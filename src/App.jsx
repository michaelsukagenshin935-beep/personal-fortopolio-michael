import { useState } from "react";
import Header from "./assets/components/Header";
import Hero from "./assets/components/Hero";
import About from "./assets/components/About";
import Service from "./assets/components/Service";
import Skill from "./assets/components/Skill";
import GetStarted from "./assets/components/GetStarted";

function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <Header setShowForm={setShowForm} />
      <Hero />
      <About />
      <Service />
      <Skill />
      <GetStarted showForm={showForm} setShowForm={setShowForm} />
    </>
  );
}

export default App;