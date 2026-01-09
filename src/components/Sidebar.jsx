import React from 'react';
import { Home, User, FileText, Briefcase, MessageSquare, Camera, PenTool, Moon, Sun } from 'lucide-react';
import { Link } from 'react-scroll';

const Sidebar = ({ toggleTheme, isDarkMode, activeSpecialty, onExplore }) => {
    const menuItems = [
        { id: 'hero', icon: <Home size={20} />, label: 'Home' },
        { id: 'about', icon: <User size={20} />, label: 'About' },
        { id: 'resume', icon: <FileText size={20} />, label: 'Resume' },
        { id: 'portfolio', icon: <Briefcase size={20} />, label: 'Works' },
        { id: 'contact', icon: <MessageSquare size={20} />, label: 'Contact' },
    ];

    return (
        <div className="fixed right-0 top-0 h-screen w-20 bg-white dark:bg-[#111] shadow-2xl z-50 hidden md:flex flex-col items-center justify-between py-10 transition-colors duration-300 border-l border-gray-100 dark:border-gray-800">
            {/* Top Branding */}
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-dark font-bold shadow-md">
                S
            </div>

            {/* Navigation */}
            <nav className="flex flex-col gap-6">
                {menuItems.map((item) => (
                    <Link
                        key={item.id}
                        to={item.id}
                        spy={true}
                        smooth={true}
                        duration={500}
                        activeClass="text-primary bg-yellow-50 dark:bg-yellow-900/20 scale-110 shadow-sm"
                        className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500 hover:text-primary transition-all cursor-pointer p-3 rounded-xl group relative"
                    >
                        {item.icon}
                        <span className="absolute right-20 bg-dark dark:bg-white text-white dark:text-dark text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-bold pointer-events-none uppercase tracking-tighter">
                            {item.label}
                        </span>
                    </Link>
                ))}
            </nav>

            {/* Bottom Actions */}
            <div className="flex flex-col gap-4 items-center">
                <button
                    onClick={toggleTheme}
                    className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-dark transition-all shadow-sm border border-gray-100 dark:border-gray-700 active:scale-95"
                >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                <div className="h-10 w-[1px] bg-gray-200 dark:bg-gray-700 my-2"></div>
                <div className="flex flex-col gap-4 text-gray-400">
                    <button
                        onClick={() => onExplore('photography')}
                        className={`p-2 rounded-lg transition-all ${activeSpecialty === 'photography' ? 'bg-primary text-dark shadow-md scale-110' : 'hover:text-primary'}`}
                        title="Photographie"
                    >
                        <Camera size={20} />
                    </button>
                    <button
                        onClick={() => onExplore('design')}
                        className={`p-2 rounded-lg transition-all ${activeSpecialty === 'design' ? 'bg-primary text-dark shadow-md scale-110' : 'hover:text-primary'}`}
                        title="Design Graphique"
                    >
                        <PenTool size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
