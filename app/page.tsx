import "../styles/home.sass";
import { Suspense } from "react";


import Header from "./components/header";
import Hero from "./components/hero";
import About from "./components/about";
import Properties from "./components/properties";
import Contact from "./components/contact";
import Footer from "./components/footer";
import ContactForms from "./components/form";


export default function Home() {
  return (
    <main className="home-page">

      <Header />

      <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
  <Hero />
</Suspense>npm run build

      <About />

      <Properties />

      <Contact />

      <Footer />

      <ContactForms />

    </main>
  );
}