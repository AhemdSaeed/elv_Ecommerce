'use client';

import React, { Suspense } from 'react';
import Header from '../components/Header';
import Footer from "../components/Footer";
import HeroSection from "../components/home/HeroSection"
import Brands from "../components/home/Brands"
import Products from "../components/home/Products"
import { motion } from "framer-motion";




const HomePage = () => {
  return (
    <>
      <Header />
      <div className="flex flex-col overflow-hidden items-center justify-center min-h-screen bg-white p-8 text-center">
        <div className=''>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl rounded-3xl font-extrabold text-center text-[#C0D6E4] mt-12 mb-6"
          >
          </motion.div>
        </div>
        <HeroSection />
        <main>
          <Brands />
          <Suspense>
            <Products />
          </Suspense>

        </main>
      </div>
      <Footer />
    </>

  );
};

export default HomePage;