import "../styles/home.sass";


import Header from "./components/header";
import Hero from "./components/hero";
import About from "./components/about";
import Properties from "./components/properties";
import Contact from "./components/contact";
import Footer from "./components/footer";


export default function Home() {
  return (
    <main className="home-page">

      <Header />

      <Hero />

      <About />

      <Properties />

      <Contact />

      <Footer />

    </main>
  );
}