import React from 'react';
import { FaTwitter, FaGithub, FaLinkedin, FaDiscord, FaYoutube } from 'react-icons/fa';
import footerImg from '../../assets/logo.png';

const Footer = () => {
    return (
        <footer className="relative bg-[#09090b] border-t border-zinc-800/50 pt-20 pb-10 overflow-hidden">
            {/* Ambient Background Glow (Optional) */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-red-900/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
                    
                    {/* --- Brand Section --- */}
                    <div className="md:col-span-5 space-y-6">
                        <div className="flex items-center gap-3 group cursor-pointer">
                            <div className="p-2 bg-zinc-900 rounded-xl border border-zinc-800 group-hover:border-red-500/50 transition-colors">
                                <img src={footerImg} alt="AI Hub Logo" className="h-8 w-auto" />
                            </div>
                            <h2 className="text-2xl font-black tracking-tighter text-white">
                                AI<span className="text-red-500">Hub</span>
                            </h2>
                        </div>

                        <p className="text-zinc-400 text-lg leading-relaxed max-w-sm">
                            Empowering the next generation of creators with unified access to 
                            <span className="text-zinc-200 font-medium"> frontier AI intelligence.</span>
                        </p>

                        {/* Social Icons - Active & Styled */}
                        <div className="flex gap-5 text-xl text-zinc-500">
                            {[
                                { Icon: FaTwitter, link: "#" },
                                { Icon: FaGithub, link: "#" },
                                { Icon: FaLinkedin, link: "#" },
                                { Icon: FaDiscord, link: "#" }
                            ].map((social, idx) => (
                                <a 
                                    key={idx} 
                                    href={social.link} 
                                    className="p-2 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-red-500/50 hover:text-red-500 hover:-translate-y-1 transition-all duration-300"
                                >
                                    <social.Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* --- Links Grid --- */}
                    <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
                        {/* Product */}
                        <div>
                            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Product</h3>
                            <ul className="space-y-4 text-zinc-400 text-sm">
                                {['Models', 'Pricing', 'Features', 'API'].map(link => (
                                    <li key={link}>
                                        <a href="#" className="hover:text-red-500 transition-colors duration-200 flex items-center group">
                                            <span className="w-0 group-hover:w-2 h-0.5 bg-red-500 mr-0 group-hover:mr-2 transition-all"></span>
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Company</h3>
                            <ul className="space-y-4 text-zinc-400 text-sm">
                                {['About Us', 'Blog', 'Careers', 'Contact'].map(link => (
                                    <li key={link}>
                                        <a href="#" className="hover:text-red-500 transition-colors duration-200">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal */}
                        <div className="col-span-2 sm:col-span-1">
                            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Legal</h3>
                            <ul className="space-y-4 text-zinc-400 text-sm">
                                {['Privacy', 'Terms', 'Cookies'].map(link => (
                                    <li key={link}>
                                        <a href="#" className="hover:text-red-500 transition-colors duration-200">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* --- Bottom Footer --- */}
                <div className="mt-20 pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-medium text-zinc-500 uppercase tracking-widest">
                    <p>© {new Date().getFullYear()} AI Hub Inc. Built for the future.</p>

                    <div className="flex items-center gap-8">
                        <a href="#" className="hover:text-white transition">Status</a>
                        <a href="#" className="hover:text-white transition">Security</a>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] text-green-500">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                            All Systems Operational
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;