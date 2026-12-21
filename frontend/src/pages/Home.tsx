
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Education from "../components/Education";

const Home = () => {
  return (
    <main className="home-page">
      <Navbar />
      <Hero />
      <Features />
      <Education />
    </main>
  );
};

export default Home;
