import React from 'react';
import { MapPin, Phone, Mail, Instagram, Twitter, Linkedin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section-container bg-white dark:bg-dark transition-colors duration-300 relative overflow-hidden">
            {/* Background element */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/5 blur-[120px] rounded-full"></div>

            <div className="flex flex-col items-center mb-20 text-center">
                <h4 className="text-primary font-black tracking-[0.4em] uppercase text-xs mb-4">PRÊT POUR UN PROJET ?</h4>
                <h2 className="text-5xl md:text-6xl font-black dark:text-white">ME CONTACTER<span className="text-primary">.</span></h2>
            </div>

            <div className="flex flex-col lg:flex-row gap-16 relative z-10">
                {/* Info Cards */}
                <div className="w-full lg:w-4/12 space-y-6">
                    <div className="bg-gray-50 dark:bg-gray-900 p-10 rounded-[2rem] border border-gray-100 dark:border-gray-800 group hover:border-primary/30 transition-all shadow-xl shadow-gray-200/50 dark:shadow-none">
                        <div className="w-16 h-16 bg-primary text-dark rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20 rotate-3 transition-transform group-hover:rotate-0">
                            <MapPin size={30} />
                        </div>
                        <h4 className="font-black text-xl mb-2 dark:text-white tracking-tight">Kinshasa, RDC</h4>
                        <p className="text-gray-500 dark:text-gray-400 text-sm italic">Disponible pour missions locales et internationales.</p>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-900 p-10 rounded-[2rem] border border-gray-100 dark:border-gray-800 group hover:border-primary/30 transition-all shadow-xl shadow-gray-200/50 dark:shadow-none">
                        <div className="w-16 h-16 bg-dark dark:bg-gray-800 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg rotate-[-3deg] transition-transform group-hover:rotate-0">
                            <Mail size={30} />
                        </div>
                        <h4 className="font-black text-xl mb-2 dark:text-white tracking-tight">shek.mpoyi@art.com</h4>
                        <p className="text-gray-500 dark:text-gray-400 text-sm italic">Réponse garantie sous 24h.</p>
                    </div>

                    <div className="flex justify-center lg:justify-start gap-4 pt-4">
                        {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                            <a key={i} href="#" className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-900 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-dark transition-all transform hover:-translate-y-1">
                                <Icon size={20} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Form */}
                <div className="w-full lg:w-8/12 bg-white dark:bg-gray-900 px-6 py-12 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-800">
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Nom Complet</label>
                            <input type="text" placeholder="Ex: Jean Mukendi" className="bg-gray-50 dark:bg-[#111] border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-primary/50 dark:text-white transition-all outline-none" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Email</label>
                            <input type="email" placeholder="jean@exemple.com" className="bg-gray-50 dark:bg-[#111] border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-primary/50 dark:text-white transition-all outline-none" />
                        </div>
                        <div className="flex flex-col gap-2 md:col-span-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Sujet du Projet</label>
                            <input type="text" placeholder="Ex: Shooting Photo / Logo Design" className="bg-gray-50 dark:bg-[#111] border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-primary/50 dark:text-white transition-all outline-none" />
                        </div>
                        <div className="flex flex-col gap-2 md:col-span-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Votre Message</label>
                            <textarea placeholder="Dites-m'en plus sur vos besoins..." rows="5" className="bg-gray-50 dark:bg-[#111] border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-primary/50 dark:text-white transition-all outline-none resize-none"></textarea>
                        </div>

                        <div className="md:col-span-2 pt-4">
                            <button type="submit" className="btn-primary w-full rounded-[18px] md:w-auto px-12 py-5 text-base shadow-primary/30">
                                ENVOYER
                                <Send size={20} className="ml-2" />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
{/* 
            <div className="mt-32 text-center text-gray-300 dark:text-gray-800 select-none">
                <span className="text-9xl md:text-[15rem] font-black tracking-tighter opacity-10">SHEK MPOYI</span>
            </div> */}
        </section>
    );
};

export default Contact;
