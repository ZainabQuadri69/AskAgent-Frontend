'use client';

import Link from 'next/link';
import { Play, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {

  return (
    <section className="relative overflow-hidden min-h-screen flex flex-col justify-center pt-24 pb-12 bg-white dark:bg-black">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-primary-50/50 via-secondary-50/30 to-transparent dark:from-primary-950/20 dark:via-secondary-950/10 dark:to-transparent blur-[100px] opacity-60" />
      </div>

      <div className="relative container-wide mx-auto z-10 text-center px-4">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 text-sm font-medium text-gray-900 dark:text-gray-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            New: GPT-4o Integration is live
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto text-5xl sm:text-7xl lg:text-8xl font-semibold tracking-tighter text-gray-900 dark:text-white leading-[1.1] mb-8"
        >
          Turn your content into <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            intelligent answers.
          </span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto text-xl sm:text-2xl text-gray-500 dark:text-gray-400 leading-relaxed mb-10"
        >
          AskAgent instantly transforms your documentation, websites, and files into a context-aware AI assistant.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Link href="/dashboard" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-gray-900 dark:bg-white text-white dark:text-black font-medium text-lg hover:scale-105 transition-transform duration-200 shadow-xl hover:shadow-2xl">
              Get Started Free
            </button>
          </Link>
          <a href="#demo" className="w-full sm:w-auto">
            <button className="group w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white font-medium text-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors flex items-center justify-center gap-2">
              <Play className="w-4 h-4 fill-current" />
              Watch Demo
            </button>
          </a>
        </motion.div>

        {/* Glsss Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow effect behind card */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-500 rounded-[2rem] opacity-20 blur-2xl animate-pulse-slow" />
          
          <div className="relative rounded-[2rem] border border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-2xl shadow-2xl overflow-hidden">
             {/* Window Controls */}
             <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-200/50 dark:border-gray-700/50 bg-white/30 dark:bg-gray-800/30">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="ml-4 px-3 py-1 rounded-md bg-gray-100/50 dark:bg-gray-700/50 text-xs text-gray-500 font-medium flex items-center gap-2">
                  <Sparkles className="w-3 h-3 text-primary-500" />
                  askagent.ai/demo
                </div>
             </div>

             {/* Chat Interface Mockup */}
             <div className="p-8 sm:p-12 min-h-[400px] flex flex-col gap-6 bg-white/40 dark:bg-gray-950/40">
                {/* Bot Message */}
                <div className="flex gap-4 max-w-2xl">
                   <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center shrink-0 shadow-lg">
                      <Sparkles className="w-5 h-5 text-white" />
                   </div>
                   <div className="space-y-2">
                      <div className="font-semibold text-gray-900 dark:text-gray-100">AskAgent</div>
                      <div className="p-4 rounded-2xl rounded-tl-none bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300 leading-relaxed">
                         <p>Hello! I've analyzed your documentation. I can help you with:</p>
                         <ul className="mt-2 space-y-1 list-disc list-inside">
                            <li>Setting up the SDK</li>
                            <li>Authentication flows</li>
                            <li>API rate limits</li>
                         </ul>
                         <p className="mt-2">What would you like to know?</p>
                      </div>
                   </div>
                </div>

                {/* User Message */}
                <div className="flex gap-4 max-w-2xl self-end flex-row-reverse">
                   <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center shrink-0">
                      <span className="text-sm font-medium">YO</span>
                   </div>
                   <div className="space-y-2 text-right">
                      <div className="font-semibold text-gray-900 dark:text-gray-100">You</div>
                      <div className="p-4 rounded-2xl rounded-tr-none bg-primary-600 text-white shadow-md text-left leading-relaxed">
                         How do I authenticate with the API?
                      </div>
                   </div>
                </div>

                 {/* Bot Followup */}
                 <div className="flex gap-4 max-w-3xl">
                   <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center shrink-0 shadow-lg">
                      <Sparkles className="w-5 h-5 text-white" />
                   </div>
                   <div className="space-y-2">
                      <div className="font-semibold text-gray-900 dark:text-gray-100">AskAgent</div>
                      <div className="p-4 rounded-2xl rounded-tl-none bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300 leading-relaxed">
                         <p>You can authenticate using your API key in the header. Here's an example:</p>
                         <div className="mt-3 p-3 rounded-lg bg-gray-900 dark:bg-black text-gray-200 font-mono text-sm overflow-x-auto">
                            <code>Authorization: Bearer YOUR_API_KEY</code>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
