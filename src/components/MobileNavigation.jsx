import React from 'react';
import { Home, User, FileText, Briefcase, MessageSquare, Moon, Sun, Camera, PenTool } from 'lucide-react';
import { Link } from 'react-scroll';

const MobileNavigation = ({ activeSpecialty }) => {
    const menuItems = [
        { id: 'hero', icon: <Home size={20} />, label: 'Accueil' },
        { id: 'about', icon: <User size={20} />, label: 'Profil' },
        { id: 'resume', icon: <FileText size={20} />, label: 'CV' },
        { id: 'portfolio', icon: <Briefcase size={20} />, label: 'Projets' },
        { id: 'contact', icon: <MessageSquare size={20} />, label: 'Contact' },
    ];

    return (
        <div className="md:hidden">
            {/* Bottom Nav (WhatsApp Style) */}
            <div className="fixed bottom-0 left-0 w-full h-20 bg-white/95 dark:bg-[#0c0c0c]/95 backdrop-blur-xl z-[60] flex items-center justify-around px-2 border-t border-gray-100 dark:border-gray-800 pb-safe shadow-[0_-10px_30px_rgba(0,0,0,0.05)] overflow-hidden">
                {menuItems.map((item) => (
                    <Link
                        key={item.id}
                        to={item.id}
                        spy={true}
                        smooth={true}
                        offset={-64}
                        duration={500}
                        activeClass="active-nav-item"
                        className="flex flex-col items-center justify-center gap-1.5 text-gray-400 dark:text-gray-500 w-16 transition-all relative py-2"
                    >
                        <div className="nav-icon-wrapper transition-all duration-300 group">
                            {item.icon}
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-tighter opacity-80">{item.label}</span>

                        {/* Dynamic Indicator (WhatsApp-ish) */}
                        <div className="active-indicator absolute -top-[1px] left-1/2 -translate-x-1/2 w-8 h-[3px] bg-primary rounded-full scale-0 transition-transform duration-300"></div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default MobileNavigation;
