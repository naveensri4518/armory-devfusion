import React from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function Testimonials() {
  const revealRef = useScrollReveal();
  const testimonials = [
    { company: 'Veritas Labs', text: 'The reliability of Armory is unmatched. We\'ve migrated our entire neural pipeline with zero downtime.', rating: 5 },
    { company: 'FlowState AI', text: 'Instead of building our own agent logic from scratch, we used Armory. Went from prototype to production launch in weeks.', rating: 5 },
    { company: 'Neural Sync', text: 'The observability tools allow us to monitor agent accuracy in real-time. It has become a vital part of our model evaluation workflow.', rating: 5 },
  ];

  return (
    <section id="testimonials" className="section bg-background" ref={revealRef}>
      <div className="container relative z-10">
        <div className="mb-16 md:mb-24">
          <div className="tech-label">
            <span className="w-2 h-2 bg-accent rounded-full animate-ping mr-2"></span>
            004 TESTIMONIALS
          </div>
          <h2 className="heading mb-6 w-full">Trusted by the <br /> pioneers</h2>
          <p className="subtitle w-full max-w-[42rem]">From high-growth startups to enterprise research labs, we are the chosen infrastructure for teams building the next era of AI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <article key={idx} className="card p-8 bg-surface/10 border-surface/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 mb-6 text-accent" aria-label="5 out of 5 stars">
                  {[...Array(test.rating)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <h3 className="font-heading font-bold text-primary text-xl mb-4">{test.company}</h3>
                <p className="body-text italic">"{test.text}"</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
