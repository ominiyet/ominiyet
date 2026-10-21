"use client";

import { motion } from "framer-motion";
import Navbar from "./Navbar";
import ContactFAB from "./ContactFAB";

export default function Header() {
  return (
    <>
      {/* Fixed animated header */}
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-50"
      >
        <Navbar />
      </motion.header>
      <ContactFAB />
    </>
  );
}
