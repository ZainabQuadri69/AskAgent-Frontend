'use client';

import { Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        {
            title: 'Product',
            links: [
                { label: 'Features', href: '#features' },
                { label: 'How It Works', href: '#how-it-works' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Changelog', href: '/changelog' },
            ],
        },
        {
            title: 'Resources',
            links: [
                { label: 'Documentation', href: '/docs' },
                { label: 'API Reference', href: '/docs/api' },
                { label: 'Community', href: '/community' },
            ],
        },
        {
            title: 'Company',
            links: [
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Careers', href: '/careers' },
                { label: 'Legal', href: '/legal' },
            ],
        },
    ];

    return (
        <footer className="relative bg-white dark:bg-black pt-20 pb-10 px-4">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />
            <div className="container-wide mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
                    <div className="col-span-2">
                        <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white block mb-6">
                            AskAgent
                        </span>
                        <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-8">
                            Building the next generation of context-aware AI agents for everyone.
                        </p>
                        <div className="flex gap-4">
                             <a href="#" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                             </a>
                             <a href="#" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                                <Github className="w-5 h-5" />
                             </a>
                             <a href="#" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                             </a>
                        </div>
                    </div>
                    
                    {footerLinks.map((column) => (
                        <div key={column.title}>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-6">
                                {column.title}
                            </h3>
                            <ul className="space-y-4">
                                {column.links.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                
                <div className="pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
                    <p>© {currentYear} AskAgent Inc. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
