import { LinkIcon } from '../../assets/svgs'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/5 transition-all duration-400 animate-fade-up">
      <div className="container h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 text-primary font-heading font-black text-2xl group cursor-pointer" aria-label="BrandLogo Home">
          <div className="relative">
            <div className="absolute inset-0 bg-accent blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-full"></div>
            <img src={LinkIcon} alt="" aria-hidden="true" className="w-8 h-8 relative z-10 filter invert brightness-0 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 opacity-90" />
          </div>
          <span className="transition-colors duration-300 group-hover:text-highlight tracking-tighter">armory</span>
        </div>
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-10">
          <a href="#features" className="nav-link group" aria-label="Go to AI Strategy section">AI Strategy</a>
          <a href="#pricing" className="nav-link group" aria-label="Go to Process Automation section">Process Automation</a>
          <a href="#testimonials" className="nav-link group" aria-label="Go to Data Intelligence section">Data Intelligence</a>
        </nav>
        <div className="flex items-center gap-6">
          <a href="#signup" className="button-primary text-xs py-2 px-5">Build A Workflow</a>
        </div>
      </div>
    </header>
  )
}
