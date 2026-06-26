import React, { useState } from 'react'
import { Cube16Solid, ChartPie, ArrowTrendingUp, Cog8Tooth } from '../../assets/svgs'
import { useScrollReveal } from '../../hooks/useScrollReveal'

const BENTO_CARDS = [
  {
    id: 'c1',
    title: 'Infinite Visual Canvas',
    desc: 'Map out multi-step agent behaviors on a high-precision grid. Drag and drop triggers, logic gates, and actions to craft custom paths.',
    icon: Cube16Solid,
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'c2',
    title: 'Autonomous Execution',
    desc: 'Run complex decision trees without manual intervention. Our engine handles conditional branching and error recovery automatically.',
    icon: Cog8Tooth,
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-2',
  },
  {
    id: 'c3',
    title: 'End-to-End Encryption',
    desc: 'Every node and data transfer is shielded by industrial-grade security. Maintain total control over your organizational data flow.',
    icon: ChartPie,
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'c4',
    title: 'Production-Ready Stack',
    desc: 'Connect core business platforms and internal services through secure, ready integrations that scale with your volume.',
    icon: ArrowTrendingUp,
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
  }
];

export default function BentoGrid() {
  // Shared state for Mobile Accordion AND Desktop Hover Context
  const [activeCardId, setActiveCardId] = useState('c1');
  const revealRef = useScrollReveal();

  // SVG Chevron
  const ChevronDown = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
  );

  return (
    <section id="bento" className="section bg-background" ref={revealRef}>
      <div className="container">
        <div className="mb-16 md:mb-24 text-center w-full">
          <div className="tech-label justify-center">
            <span className="w-2 h-2 bg-accent rounded-full animate-ping mr-2"></span>
            002 PRODUCT
          </div>
          <h2 className="heading mb-6 w-full">Build logic at <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">scale</span></h2>
          <p className="subtitle w-full max-w-[48rem] mx-auto">Design, deploy, and manage sophisticated AI workflows through an intuitive visual interface. No complex coding—just pure logic.</p>
        </div>

        {/* The Grid/Accordion Wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
          {BENTO_CARDS.map((card) => {
            const isActive = activeCardId === card.id;

            return (
              <article 
                key={card.id}
                onMouseEnter={() => setActiveCardId(card.id)} // Tracks context on desktop
                className={`card flex flex-col p-8 group relative overflow-hidden ${card.colSpan} ${card.rowSpan} ${isActive ? 'bg-surface/20 border-primary/30 shadow-[0_8px_32px_0_rgba(255,200,1,0.05)]' : 'bg-surface/5 border-surface/20'}`}
              >
                {/* Decorative glowing orb on active */}
                <div className={`absolute -right-10 -top-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl transition-opacity duration-400 ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>

                {/* Mobile Accordion Header (Clickable) */}
                <div 
                  className="flex items-start justify-between cursor-pointer md:cursor-auto relative z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
                  onClick={() => setActiveCardId(card.id)}
                  aria-expanded={isActive}
                  aria-controls={`bento-content-${card.id}`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveCardId(card.id);
                    }
                  }}
                >
                  <div className="flex flex-col items-start gap-6">
                    <div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center border border-white/5 transition-transform duration-400 ease-in-out group-hover:scale-110">
                      <img src={card.icon} alt="" aria-hidden="true" className="w-6 h-6 text-primary filter invert opacity-80" />
                    </div>
                    <h3 className="text-2xl font-bold font-heading text-primary">{card.title}</h3>
                  </div>

                  {/* Mobile Chevron */}
                  <div className="md:hidden mt-2 text-primary opacity-50 transition-transform duration-400 ease-in-out">
                    <div className={`transform ${isActive ? 'rotate-180' : 'rotate-0'}`}>
                      <ChevronDown />
                    </div>
                  </div>
                </div>

                {/* Accordion Content (Mobile Hidden/Shown, Desktop Always Visible) */}
                <div 
                  id={`bento-content-${card.id}`}
                  className={`relative z-10 overflow-hidden transition-all duration-400 ease-in-out md:max-h-[500px] md:opacity-100 md:mt-4 ${isActive ? 'max-h-48 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'}`}
                >
                  <p className="body-text">{card.desc}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
