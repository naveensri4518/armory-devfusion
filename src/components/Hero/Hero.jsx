import { ArrowTrendingUp } from '../../assets/svgs'

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
      {/* Abstract Glowing Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-40 pointer-events-none">
        <div className="absolute w-[800px] h-[800px] bg-surface rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-float"></div>
        <div className="absolute w-[600px] h-[600px] bg-accent/20 rounded-full mix-blend-screen filter blur-[100px] opacity-30 translate-x-1/3"></div>
      </div>
      
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="container relative z-10 text-center max-w-[64rem] mx-auto">
        <div className="tech-label inline-flex justify-center animate-fade-up mx-auto mb-4">
          <span className="w-2 h-2 bg-accent rounded-full animate-ping mr-2"></span>
          Next-Gen Infrastructure
        </div>
        
        <h1 className="heading mb-8 animate-fade-up delay-100 max-w-[56rem] mx-auto">
          Power your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">future with AI</span>
        </h1>
        
        <p className="subtitle max-w-[42rem] mx-auto mb-12 animate-fade-up delay-200">
          Deploy custom enterprise agents and automate complex workflows. Scale your intelligence with our platform today.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-up delay-300">
          <a href="#signup" className="button-primary group" aria-label="Build a Workflow">
            Build A Workflow
            <img src={ArrowTrendingUp} className="w-4 h-4 ml-3 filter invert group-hover:translate-x-1 transition-transform duration-200" alt="" aria-hidden="true" loading="eager" />
          </a>
        </div>
      </div>
    </section>
  )
}
