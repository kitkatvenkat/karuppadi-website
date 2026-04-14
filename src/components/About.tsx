import React from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import img1 from '../images/karupadi-making.jpg'

export const About: React.FC = () => {
  return (
    <div className="bg-[#FFF8EE]">
      {/* Header */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#C68642] uppercase tracking-[0.3em] text-sm font-bold mb-4 block"
          >
            Our Story
          </motion.span>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-[#2E2E2E] mb-4"
          >
            Sri Ram Traders
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-lg md:text-xl text-[#2E2E2E]/70 mb-8"
          >
            A Legacy of <span className="italic font-serif">Purity</span>
          </motion.p>

          <div className="h-1 w-24 bg-[#6B4F1D] mx-auto rounded-full" />
        </div>
      </section>

      {/* Story Blocks */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* Block 1 */}
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={img1}
                  alt="Traditional Cooking"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-6"
            >
              <h2 className="text-3xl font-bold text-[#2E2E2E]">
                The Art of Karupadi Making
              </h2>

              <p className="text-[#2E2E2E]/70 leading-relaxed text-lg">
                At <strong>Sri Ram Traders</strong>, for generations, the villages of Southern India have perfected the craft of extracting
                “Neera” (palm sap) and transforming it into the golden blocks of Karupadi.
              </p>

              <p className="text-[#2E2E2E]/70 leading-relaxed">
                It’s a labor-intensive process that begins at dawn. Our palm climbers scale heights of 40–50 feet to collect fresh sap
                in clay pots coated with lime to prevent fermentation. This raw nectar is then boiled in massive iron vats over a
                wood-fired hearth until it reaches a thick, syrupy consistency.
              </p>

              <div className="pt-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#6B4F1D]/10 flex items-center justify-center text-[#6B4F1D] font-semibold">
                    1
                  </div>
                  <p className="font-semibold">Sustainable Harvesting</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#6B4F1D]/10 flex items-center justify-center text-[#6B4F1D] font-semibold">
                    2
                  </div>
                  <p className="font-semibold">Wood-fired Slow Cooking</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Block 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-12 md:gap-24">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1677146334971-3fb697b4060e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg"
                  alt="Organic Palm Jaggery"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-6"
            >
              <h2 className="text-3xl font-bold text-[#2E2E2E]">
                Zero Chemicals, Pure Love
              </h2>

              <p className="text-[#2E2E2E]/70 leading-relaxed text-lg">
                Unlike commercial sugar or jaggery, our Karupadi is never bleached. We follow time-honored practices and, in select
                varieties, use traditional ingredients like “Sukku” (dried ginger) and “Milagu” (pepper).
              </p>

              <p className="text-[#2E2E2E]/70 leading-relaxed">
                The deep brown color and earthy aroma are natural indicators of rich minerals such as iron, potassium, and magnesium.
                By choosing our Karupadi, you’re not just buying a sweetener—you’re supporting a sustainable ecosystem and a living
                heritage.
              </p>

              <blockquote className="border-l-4 border-[#C68642] pl-6 italic text-xl text-[#6B4F1D]">
                “At Sri Ram Traders, our mission is to bridge the gap between rural artisans and modern homes—ensuring the essence of
                our villages stays pure.”
              </blockquote>
            </motion.div>
          </div>

        </div>

        {/* Footer Line */}
        <p className="text-center text-sm text-[#2E2E2E]/60 pt-16">
          Sri Ram Traders • Pure Traditional Udangudi Karupadi
        </p>
      </section>
    </div>
  );
};
