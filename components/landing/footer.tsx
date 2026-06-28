"use client";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant py-12">
      <div className="max-w-max-content-width mx-auto px-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
              work
            </span>
            <span className="font-bold text-sm text-primary">GetHired</span>
          </div>
          <p className="text-xs text-on-surface-variant mb-6 max-w-xs leading-relaxed">
            The intelligence workspace for modern job seekers and high-velocity career growth.
          </p>
          <div className="flex gap-3">
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined text-base">public</span>
            </a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined text-base">share</span>
            </a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined text-base">mail</span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-bold text-on-background mb-4">Product</h4>
          <ul className="space-y-2.5 text-xs text-on-surface-variant">
            <li><a className="hover:text-primary transition-colors" href="#">Features</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Integrations</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Enterprise</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Pricing</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-on-background mb-4">Resources</h4>
          <ul className="space-y-2.5 text-xs text-on-surface-variant">
            <li><a className="hover:text-primary transition-colors" href="#">Documentation</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">API Reference</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Blog</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Community</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-on-background mb-4">Company</h4>
          <ul className="space-y-2.5 text-xs text-on-surface-variant">
            <li><a className="hover:text-primary transition-colors" href="#">About Us</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Careers</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Security</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Privacy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-on-background mb-4">Support</h4>
          <ul className="space-y-2.5 text-xs text-on-surface-variant">
            <li><a className="hover:text-primary transition-colors" href="#">Help Center</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Status</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-max-content-width mx-auto px-4 pt-10 mt-10 border-t border-outline flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[11px] text-on-surface-variant">© 2024 GetHired Inc. All rights reserved.</p>
        <div className="flex gap-4 text-[11px] text-on-surface-variant">
          <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
          <a className="hover:text-primary transition-colors" href="#">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
}
