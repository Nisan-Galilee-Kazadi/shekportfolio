import React, { useState } from 'react';
import { Camera, PenTool, Github, Linkedin, Instagram, Twitter, Wifi } from 'lucide-react';

const Header = ({ toggleTheme, isDarkMode, activeSpecialty, onExplore }) => {
    const [showSocials, setShowSocials] = useState(false);
    return (
        <>
            <header className="fixed top-0 inset-x-0 h-20 bg-white/80 dark:bg-dark/80 backdrop-blur-xl z-[60] flex items-center justify-between px-4 md:px-12 border-b border-gray-100 dark:border-gray-800 transition-all duration-300 md:pr-28 overflow-hidden">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-dark font-black text-xl shadow-lg shadow-primary/20 rotate-3 hover:rotate-0 transition-transform cursor-pointer">
                        S
                    </div>
                    <div className="hidden sm:block">
                        <h1 className="text-sm font-black dark:text-white tracking-tighter uppercase">Shek Mpoyi</h1>
                        <p className="text-[8px] font-bold text-primary tracking-[0.2em] uppercase">Artiste Multi-disciplinaire</p>
                    </div>
                </div>

                {/* Specialty Selector (The "Soquette") */}
                <div className="flex p-1.5 bg-gray-100/50 dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
                    <button
                        onClick={() => onExplore('photography')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black transition-all duration-300 ${activeSpecialty === 'photography' ? 'bg-primary text-dark shadow-lg scale-105' : 'text-gray-400 hover:text-dark dark:hover:text-white'}`}
                    >
                        <Camera size={14} />
                        <span className="hidden xs:inline">PHOTOGRAPHIE</span>
                        <span className="xs:hidden">PHOTO</span>
                    </button>
                    <button
                        onClick={() => onExplore('design')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black transition-all duration-300 ${activeSpecialty === 'design' ? 'bg-primary text-dark shadow-lg scale-105' : 'text-gray-400 hover:text-dark dark:hover:text-white'}`}
                    >
                        <PenTool size={14} />
                        <span className="hidden xs:inline">GRAPHIC DESIGN</span>
                        <span className="xs:hidden">DESIGN</span>
                    </button>
                </div>

                {/* WiFi Button for Mobile */}
                <button
                    onClick={() => setShowSocials(!showSocials)}
                    className={`md:hidden w-11 h-11 flex items-center justify-center rounded-2xl transition-all border border-transparent active:scale-95 shadow-sm group ${showSocials ? 'bg-primary text-dark' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:border-primary/50'}`}
                >
                    <Wifi size={20} className={`${showSocials ? 'animate-spin' : 'group-hover:scale-110'} transition-transform`} />
                </button>

                {/* Social Media Icons - Desktop */}
                <div className="hidden md:flex items-center gap-2">
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 transition-all border border-transparent active:scale-95 shadow-sm hover:border-primary/50 group"
                    >
                        <Github size={20} className="group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 transition-all border border-transparent active:scale-95 shadow-sm hover:border-primary/50 group"
                    >
                        <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 transition-all border border-transparent active:scale-95 shadow-sm hover:border-primary/50 group"
                    >
                        <Instagram size={20} className="group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 transition-all border border-transparent active:scale-95 shadow-sm hover:border-primary/50 group"
                    >
                        <Twitter size={20} className="group-hover:scale-110 transition-transform" />
                    </a>
                </div>
            </header>

            {/* Social Media Icons - Mobile with Animation */}
            {showSocials && (
                <div className={`md:hidden fixed right-4 top-24 z-[60] flex flex-col gap-2 transition-all duration-500 opacity-100 translate-x-0`}>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/90 dark:bg-gray-800/90 text-gray-600 dark:text-gray-300 transition-all border border-gray-200 dark:border-gray-700 active:scale-95 shadow-md hover:border-primary/50 group"
                        style={{ transitionDelay: '100ms' }}
                    >
                        <Github size={18} className="group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/90 dark:bg-gray-800/90 text-gray-600 dark:text-gray-300 transition-all border border-gray-200 dark:border-gray-700 active:scale-95 shadow-md hover:border-primary/50 group"
                        style={{ transitionDelay: '200ms' }}
                    >
                        <Linkedin size={18} className="group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/90 dark:bg-gray-800/90 text-gray-600 dark:text-gray-300 transition-all border border-gray-200 dark:border-gray-700 active:scale-95 shadow-md hover:border-primary/50 group"
                        style={{ transitionDelay: '300ms' }}
                    >
                        <Instagram size={18} className="group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/90 dark:bg-gray-800/90 text-gray-600 dark:text-gray-300 transition-all border border-gray-200 dark:border-gray-700 active:scale-95 shadow-md hover:border-primary/50 group"
                        style={{ transitionDelay: '400ms' }}
                    >
                        <Twitter size={18} className="group-hover:scale-110 transition-transform" />
                    </a>
                </div>
            )}
        </>
    );
};

export default Header;
