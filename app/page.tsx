"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Installation from "@/components/Installation";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeItem, setActiveItem] = useState('#');
  
  return (
    <>
      <Navbar activeItem={activeItem} setActiveItem={setActiveItem} />
      <Hero setActiveItem={setActiveItem} />
      <Installation />
      <Features />
      <Footer setActiveItem={setActiveItem} />
    </>
  );
}
