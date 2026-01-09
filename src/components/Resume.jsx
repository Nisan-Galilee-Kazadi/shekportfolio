import React from 'react';
import { motion } from 'framer-motion';

const Resume = () => {
    const education = [
        { year: '2016 - 2018', title: 'Graphisme Digital', sub: 'Institut des Arts', desc: 'Expertise en communication visuelle et design d\'image.' },
        { year: '2013 - 2016', title: 'Arts Plastiques', sub: 'Académie des Beaux-Arts', desc: 'Apprentissage des bases de la composition et de la couleur.' },
    ];

    const experience = [
        { year: '2020 - Présent', title: 'Directeur Créatif', sub: 'Shek Studio', desc: 'Gestion de projets branding et reportages photo haut de gamme.' },
        { year: '2018 - 2020', title: 'Freelance Designer', sub: 'Kinshasa', desc: 'Collaboration avec diverses agences pour des campagnes locales.' },
    ];

    return (
        <section id="resume" className="section-container bg-gray-50 dark:bg-[#080808] transition-colors duration-300">
            <div className="flex flex-col items-center mb-20">
                <h4 className="text-primary font-black tracking-[0.4em] uppercase text-xs mb-4">MON PARCOURS</h4>
                <h2 className="text-5xl font-black dark:text-white">DANS LE TEMPS<span className="text-primary">.</span></h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative">
                {/* Vertical Line for timeline effect */}
                <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gray-200 dark:bg-gray-800 hidden lg:block"></div>

                {/* Education */}
                <div className="space-y-12">
                    <h3 className="text-3xl font-black mb-8 dark:text-white flex items-center gap-4">
                        <span className="w-10 h-[2px] bg-primary"></span> ÉDUCATION
                    </h3>
                    <div className="flex flex-col gap-10">
                        {education.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-xl hover:shadow-primary/5 border border-transparent dark:border-gray-800 hover:border-primary/20 transition-all"
                            >
                                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-primary rounded-full hidden lg:flex items-center justify-center border-4 border-white dark:border-dark z-10"></div>
                                <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full mb-4 inline-block uppercase tracking-widest">{item.year}</span>
                                <h3 className="text-2xl font-black text-dark dark:text-white mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
                                <div className="text-gray-400 font-bold mb-4 text-sm tracking-tight">{item.sub}</div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-4">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Experience */}
                <div className="space-y-12 lg:pt-24">
                    <h3 className="text-3xl font-black mb-8 dark:text-white flex items-center gap-4">
                        <span className="w-10 h-[2px] bg-primary"></span> EXPÉRIENCE
                    </h3>
                    <div className="flex flex-col gap-10">
                        {experience.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-xl hover:shadow-primary/5 border border-transparent dark:border-gray-800 hover:border-primary/20 transition-all"
                            >
                                <div className="absolute -left-[43px] top-1/2 -translate-y-1/2 w-6 h-6 bg-dark dark:bg-primary rounded-full hidden lg:flex items-center justify-center border-4 border-white dark:border-dark z-10 animate-pulse"></div>
                                <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full mb-4 inline-block uppercase tracking-widest">{item.year}</span>
                                <h3 className="text-2xl font-black text-dark dark:text-white mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
                                <div className="text-gray-400 font-bold mb-4 text-sm tracking-tight">{item.sub}</div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-4">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Resume;
