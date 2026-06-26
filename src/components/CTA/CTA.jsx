import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function CTA() {
  const revealRef = useScrollReveal();
  return (
    <section className="section bg-surface/30 border-y border-white/5 relative" ref={revealRef}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-surface)_0%,_transparent_70%)] opacity-30 pointer-events-none"></div>
      <div className="container relative z-10 text-center max-w-[48rem] mx-auto">
        <h2 className="heading mb-6">Ready to get started?</h2>
        <p className="subtitle mb-10">Join thousands of companies already using our platform to grow their business.</p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a href="#signup" className="button-primary">Start your free trial</a>
          <a href="#sales" className="button-secondary">Contact Sales</a>
        </div>
      </div>
    </section>
  )
}
