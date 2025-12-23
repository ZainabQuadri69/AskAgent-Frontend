'use client';

import { Brain, Database, Sparkles, Zap, Shield, Layers, Search, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'Advanced RAG',
    description: 'Retrieval-Augmented Generation combines your data with OpenAI\'s intelligence for accurate, hallucination-free answers.',
    icon: Brain,
    className: 'md:col-span-2',
    gradient: 'bg-gradient-to-br from-primary-500/5 via-secondary-500/5 to-accent-500/5'
  },
  {
    title: 'Vector Search',
    description: 'Powered by Qdrant for lightning-fast semantic retrieval.',
    icon: Search,
    className: 'md:col-span-1',
    gradient: 'bg-gradient-to-br from-accent-500/5 to-primary-500/5'
  },
  {
    title: 'Smart Ingestion',
    description: 'Automatically process PDFs, Word docs, and websites into optimized chunks.',
    icon: FileText,
    className: 'md:col-span-1',
    gradient: 'bg-gradient-to-br from-secondary-500/5 to-primary-500/5'
  },
  {
    title: 'Auto-Syncing',
    description: 'Keep your agent up-to-date. When your content changes, your agent learns instantly.',
    icon: Zap,
    className: 'md:col-span-2',
    gradient: 'bg-gradient-to-br from-primary-500/5 to-secondary-500/5'
  },
  {
    title: 'Enterprise Security',
    description: 'Bank-grade encryption, SOC2 compliant infrastructure, and role-based access control.',
    icon: Shield,
    className: 'md:col-span-3',
    gradient: 'bg-gradient-to-r from-gray-500/5 via-gray-400/5 to-gray-500/5'
  },
];

export default function Features() {
  return (
    <section className="py-32 bg-white dark:bg-black">
      <div className="container-wide mx-auto px-4">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 dark:text-white mb-6">
            Everything you need to build <br />
            <span className="text-gray-500 dark:text-gray-400">world-class AI agents.</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
             A complete toolkit designed for developers who demand performance, accuracy, and control.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl p-8 border border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 ${feature.className}`}
            >
              {/* Hover Gradient Background */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${feature.gradient}`} />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-gray-900 dark:text-white" />
                </div>
                
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Decorative Elements for larger cards */}
                {feature.className.includes('col-span-2') && (
                   <div className="absolute right-0 bottom-0 opacity-10 dark:opacity-5 transform translate-x-1/4 translate-y-1/4">
                      <feature.icon className="w-64 h-64" />
                   </div>
                )}
                 {feature.className.includes('col-span-3') && (
                   <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-10 dark:opacity-5 hidden md:block">
                      <feature.icon className="w-48 h-48" />
                   </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
