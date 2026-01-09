import React from 'react';
import { Camera, PenTool, Moon, Sun } from 'lucide-react';

const Header = ({ toggleTheme, isDarkMode, activeSpecialty, onExplore }) => {
    return (
        <header className="fixed top-0 inset-x-0 h-20 bg-white/80 dark:bg-dark/80 backdrop-blur-xl z-[60] flex items-center justify-between px-4 md:px-12 border-b border-gray-100 dark:border-gray-800 transition-all duration-300 md:pr-20 overflow-hidden">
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

            <button
                onClick={toggleTheme}
                className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 transition-all border border-transparent active:scale-95 shadow-sm hover:border-primary/50 group"
            >
                {isDarkMode ? <Sun size={20} className="group-hover:rotate-45 transition-transform" /> : <Moon size={20} className="group-hover:-rotate-12 transition-transform" />}
            </button>
        </header>
    );
};

export default Header;
