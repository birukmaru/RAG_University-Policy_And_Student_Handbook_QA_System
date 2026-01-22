import React from "react";
import { DISCLAIMER_TEXT } from "../constants";

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto py-12 px-4 border-t border-slate-200">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-3">
              About the System
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              This portal uses advanced language modeling to search through
              hundreds of pages of university policy. It is designed to help
              students find information quickly without manual handbook
              searching.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-3">
              Disclaimer
            </h3>
            <p className="text-sm text-slate-500 italic">{DISCLAIMER_TEXT}</p>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-slate-400">
          <p>© 2026 Addis Ababa University</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-indigo-600">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-indigo-600">
              Contact Support
            </a>
            <a href="#" className="hover:text-indigo-600">
              Report Inaccuracy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
