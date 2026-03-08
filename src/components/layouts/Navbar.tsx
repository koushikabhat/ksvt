"use client";


import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import { Menu, X } from "lucide-react";
import { useState } from "react";



//navbar 
const navLinks = [
    {name : "Home", href : '/'},
    {name : "About", href : '/about'},
    {name : "Sevas", href :'/sevas'},
    {name : "Gallery", href : '/gallery'},
    { name: "Contact", href: "/contact" },
]


const Navbar = () => {

    //for mobile apps
    const [menuOpen, setMenuOpen] = useState(false);

    const pathname = usePathname();
    
    return(
    <>
        {/* Top Maroon Strip */}
        <div className="h-6 bg-[#7A1C1C]" />
        

        {/* Main Navbar */}
        <header className="bg-white shadow-sm">
            <div className="relative h-18 max-w-7xl mx-auto px-6 py-4 flex items-center">

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-amber-600 rounded-sm" />
                </div>

                <nav className="hidden md:flex items-center text-sm font-medium tracking-wide absolute left-1/2 -translate-x-1/2">
                    {navLinks.map((link, index) => (
                    <div key={link.name} className="flex items-center">
                        <Link
                        href={link.href}
                        className={clsx(
                            "px-3 py-1 transition-colors duration-200",
                            pathname === link.href
                            ? "text-black border-b-2 border-amber-600"
                            : "text-gray-700 hover:text-black"
                        )}
                        >
                        {link.name.toUpperCase()}
                        </Link>

                        {/* Separator */}
                        {index !== navLinks.length - 1 && (
                        <span className="text-gray-400">|</span>
                        )}
                    </div>
                    ))}

                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden ml-auto"
                    onClick={() => setMenuOpen(!menuOpen)}
                    >
                    {menuOpen ? <X size={26} /> : <Menu size={26} />}
                </button> 
            </div>
            {menuOpen && (
                    <div className="md:hidden border-t">
                        <nav className="flex flex-col items-center py-4 space-y-3">
                        {navLinks.map((link) => (
                            <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className={clsx(
                                "text-sm font-medium",
                                pathname === link.href
                                ? "text-black border-b-2 border-amber-600"
                                : "text-gray-700 hover:text-black"
                            )}
                            >
                            {link.name.toUpperCase()}
                            </Link>
                        ))}
                        </nav>
                    </div>
                )}

        </header>
    </>
    )
}

export default Navbar;