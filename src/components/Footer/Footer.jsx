export default function Footer() {
  return (
    <footer className="bg-[#0c1419] pt-16 pb-8 overflow-hidden relative border-t border-surface/20">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h4 className="tech-label text-secondary mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="nav-link">Home</a></li>
              <li><a href="#" className="nav-link">Pricing</a></li>
              <li><a href="#" className="nav-link">Projects</a></li>
              <li><a href="#" className="nav-link">Articles</a></li>
            </ul>
          </div>
          <div>
            <h4 className="tech-label text-secondary mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="nav-link">About Us</a></li>
              <li><a href="#" className="nav-link">Contact Us</a></li>
              <li><a href="#" className="nav-link">Book A Call</a></li>
            </ul>
          </div>
          <div>
            <h4 className="tech-label text-secondary mb-6">Policies</h4>
            <ul className="space-y-4">
              <li><a href="#" className="nav-link">Terms & Conditions</a></li>
              <li><a href="#" className="nav-link">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="tech-label text-secondary mb-6">Newsletter</h4>
            <div className="flex flex-col sm:flex-row gap-2">
              <input type="email" placeholder="hello@armory.dev" className="bg-surface/20 border border-surface/50 rounded-sm px-4 py-3 w-full text-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label="Email address" />
              <button className="button-primary px-4 py-3 text-xs w-full sm:w-auto mt-2 sm:mt-0">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Huge Typography from Demo */}
        <div className="w-full border-t border-surface/30 pt-8 flex flex-col items-center">
          <h2 className="text-[14vw] font-black tracking-tighter leading-none text-primary/5 select-none pointer-events-none mb-6">
            armory
          </h2>
          <div className="flex flex-col md:flex-row w-full justify-between items-center text-xs text-secondary/50 font-heading gap-4 text-center">
            <p>&copy; 2026 Armory AI. All rights reserved.</p>
            <p>Built for the future.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
