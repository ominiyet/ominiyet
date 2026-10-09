"use client";

import TopBar from "./TopBar";
import Navbar from "./Navbar";
import ContactFAB from "./ContactFAB";

export default function Header() {
    return (
        <>
            {/* Fixed header — sits above the hero slider */}
            <header className="fixed top-0 left-0 w-full z-50">
                <TopBar />
                <Navbar />
            </header>
            <ContactFAB />
        </>
    );
}
