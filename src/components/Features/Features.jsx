import React from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { Cog8Tooth, ChartPie, ArrowTrendingUp } from '../../assets/svgs'

export default function Features() {
  const revealRef = useScrollReveal();

  return (
    <section id="features" className="section bg-background" ref={revealRef}>
      <div className="container relative z-10">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="w-full md:flex-1 max-w-[42rem]">
            <div className="tech-label inline-flex">
              <span className="w-2 h-2 bg-accent rounded-full animate-ping mr-2"></span>
              001 INFRASTRUCTURE
            </div>
            <h2 className="heading mb-6">Engineered for <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">autonomy</span></h2>
            <p className="subtitle max-w-[42rem]">Go beyond simple chat interfaces. We provide the underlying architecture to build, test, and scale enterprise-grade agents.</p>
          </div>
          <div className="hidden md:flex gap-4">
            <div className="text-right">
              <div className="text-4xl font-heading font-black text-primary">12ms</div>
              <div className="text-xs text-secondary/60 uppercase tracking-widest mt-1">Latency</div>
            </div>
            <div className="w-px bg-surface/50 h-12 mx-4"></div>
            <div className="text-right">
              <div className="text-4xl font-heading font-black text-primary">99%</div>
              <div className="text-xs text-secondary/60 uppercase tracking-widest mt-1">Uptime</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <article className="card p-8 group flex flex-col bg-surface/20 border-surface/20">
            <div className="w-14 h-14 rounded-lg bg-surface/50 flex items-center justify-center mb-8 border border-white/5 transition-transform duration-400 ease-in-out group-hover:scale-110 group-hover:border-primary/30">
              <img src={Cog8Tooth} alt="Automation features icon" className="w-7 h-7 text-primary transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110 filter invert opacity-80" loading="lazy" />
            </div>
            <h3 className="text-2xl font-bold font-heading text-primary mb-4">Prime Logic</h3>
            <p className="body-text">We prioritize high-fidelity model alignment to ensure your agents deliver consistent results.</p>
          </article>

          {/* Feature 2 */}
          <article className="card p-8 group flex flex-col bg-surface/20 border-surface/20">
            <div className="w-14 h-14 rounded-lg bg-surface/50 flex items-center justify-center mb-8 border border-white/5 transition-transform duration-400 ease-in-out group-hover:scale-110 group-hover:border-primary/30">
              <img src={ChartPie} alt="Analytics features icon" className="w-7 h-7 text-primary transition-transform duration-500 group-hover:scale-125 filter invert opacity-80" loading="lazy" />
            </div>
            <h3 className="text-2xl font-bold font-heading text-primary mb-4">Total Clarity</h3>
            <p className="body-text">Gain full observability into how your data is processed, indexed, and retrieved by your AI.</p>
          </article>

          {/* Feature 3 */}
          <article className="card p-8 group flex flex-col bg-surface/20 border-surface/20">
            <div className="w-14 h-14 rounded-lg bg-surface/50 flex items-center justify-center mb-8 border border-white/5 transition-transform duration-400 ease-in-out group-hover:scale-110 group-hover:border-primary/30">
              <img src={ArrowTrendingUp} alt="Growth features icon" className="w-7 h-7 text-primary transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 filter invert opacity-80" loading="lazy" />
            </div>
            <h3 className="text-2xl font-bold font-heading text-primary mb-4">Fast Cycles</h3>
            <p className="body-text">Transition from prototype to production in weeks, not months, with our pre-built frameworks.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
