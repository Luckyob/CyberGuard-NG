
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Education from "../components/Education";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <main className="home-page">
      <Navbar />
      <Hero />
      <Features />
      <Education />
      <HowItWorks />
      <Footer />
    </main>
  );
};

export default Home;
