'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Connect',
    description: 'Paste your website URL or upload documents. We support PDF, DOCX, and TXT.'
  },
  {
    number: '02',
    title: 'Index',
    description: 'Our AI processes your content, creating semantic vectors for accurate retrieval.'
  },
  {
    number: '03',
    title: 'Deploy',
    description: 'Get a chat interface instantly. Embed into your site or share with a link.'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 bg-gray-50 dark:bg-black border-t border-gray-200/50 dark:border-gray-800 overflow-hidden relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] dark:opacity-[0.05]" />
      <div className="container-wide mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-center mb-24 text-gray-900 dark:text-white">
          It works like magic.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-gray-200 dark:bg-gray-800 -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative bg-white/50 dark:bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-gray-200/50 dark:border-white/10"
            >
              <div className="w-24 h-24 mb-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl flex items-center justify-center text-3xl font-mono font-bold text-gray-900 dark:text-white shadow-sm mx-auto md:mx-0 group-hover:scale-110 transition-transform duration-300">
                {step.number}
              </div>
              
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white text-center md:text-left">
                {step.title}
              </h3>
              
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed text-center md:text-left">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
