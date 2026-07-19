import Hero from "../components/Hero";
import ServicesHomepage from "../components/ServicesHomepage";
import Navbar from "../layouts/Navbar";

const Home = () => {
  return (
    <div>
      <header>
        <Navbar />
      </header>
      <main>
        <Hero />
        <ServicesHomepage />
      </main>
    </div>
  );
};

export default Home;
