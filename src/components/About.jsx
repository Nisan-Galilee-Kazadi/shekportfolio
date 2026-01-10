import React from 'react';
import { motion } from 'framer-motion';
import { Camera, PenTool, Award, Users, Coffee, Rocket, Globe, Palette } from 'lucide-react';

const About = ({ activeTab, artistName }) => {
    const isDesign = activeTab === 'design';

    const images = {
        default: "https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=1899&auto=format&fit=crop",
        design: "https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=1899&auto=format&fit=crop",
        photography: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop"
    };

    return (
        <section id="about" className="section-container bg-white dark:bg-[#0c0c0c] transition-colors duration-300">
            <div className="flex flex-col lg:flex-row gap-16 items-start">

                {/* Profile Image Area */}
                <motion.div
                    key={activeTab + "-image"}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full lg:w-5/12 relative"
                >
                    <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-b-8 border-primary group">
                        <img
                            src={activeTab ? images[activeTab] : images.default}
                            alt={artistName}
                            className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-60"></div>
                        <div className="absolute bottom-8 left-8 right-8">
                            <p className="text-primary font-black text-2xl tracking-tighter drop-shadow-lg">
                                {activeTab ? (isDesign ? '#GRAPHIC' : '#PHOTO') : '#CREATIVE'}
                            </p>
                        </div>
                    </div>
                    {/* Decors */}
                    <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 blur-3xl rounded-full"></div>
                    <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary/30 blur-2xl rounded-full"></div>
                </motion.div>

                {/* Content Area */}
                <div className="w-full lg:w-7/12 pt-6">
                    <motion.div
                        key={activeTab + "-text"}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-[2px] w-12 bg-primary"></div>
                            <h4 className="text-primary font-black tracking-[0.3em] uppercase text-sm">A PROPOS</h4>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight dark:text-white">
                            {artistName}<span className="text-primary">.</span><br />
                            L'Artiste derrière <span className="underline decoration-primary/40">l'Objectif</span>
                        </h2>

                        <p className="text-gray-600 dark:text-gray-400 mb-10 text-lg leading-relaxed">
                            {isDesign
                                ? "Graphiste de formation et de passion, je donne vie à vos concepts à travers des designs épurés et impactants. Mon approche mêle rigueur technique et explosion créative pour offrir une identité visuelle forte et mémorable à chaque projet."
                                : activeTab === 'photography'
                                    ? "Photographe passionné par la lumière et les émotions brutes. Je me spécialise dans le portrait et l'événementiel, cherchant toujours cet instant fugace où le vrai visage de la personne ou du moment se révèle."
                                    : "Artiste polyvalent basé à Kinshasa. J'allie le sens de la composition du graphiste à l'œil attentif du photographe pour proposer une vision artistique complète et cohérente. Pour moi, chaque Pixel et chaque Grain d'image raconte une histoire unique."
                            }
                        </p>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
                            {[
                                { val: '08+', label: 'Ans Exp' },
                                { val: '150+', label: 'Projets' },
                                { val: '100+', label: 'Clients' },
                                { val: '24/7', label: 'Support' }
                            ].map((stat, i) => (
                                <div key={i} className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl text-center border border-gray-100 dark:border-gray-800 transition-transform hover:-translate-y-2">
                                    <h3 className="text-3xl font-black text-primary mb-1">{stat.val}</h3>
                                    <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        {/* Services/Excellence */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex gap-5">
                                <div className="w-14 h-14 bg-primary text-dark rounded-xl flex items-center justify-center shrink-0 shadow-lg rotate-3">
                                    <Palette size={28} />
                                </div>
                                <div>
                                    <h4 className="font-black mb-2 dark:text-white text-lg tracking-tight">Design Graphique</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 italic">Logos, Branding, Flyers & UI Design.</p>
                                </div>
                            </div>
                            <div className="flex gap-5">
                                <div className="w-14 h-14 bg-dark dark:bg-primary text-white dark:text-dark rounded-xl flex items-center justify-center shrink-0 shadow-lg -rotate-3 transition-colors">
                                    <Camera size={28} />
                                </div>
                                <div>
                                    <h4 className="font-black mb-2 dark:text-white text-lg tracking-tight">Photographie</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 italic">Portraits, Mode, Événements & Retouche.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
