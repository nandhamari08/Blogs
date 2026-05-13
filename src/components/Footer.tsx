import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-6">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">


          {/* Copyright */}
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest text-center">
            © 2026 DevInk Platform. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
