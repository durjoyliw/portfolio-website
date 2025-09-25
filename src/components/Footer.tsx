import React from 'react';
import { FileText, Mail, Linkedin, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          {/* Location */}
          <div className="flex items-center text-gray-500 dark:text-gray-400">
            <MapPin className="w-4 h-4 mr-2" />
            <span>Paris, France</span>
          </div>
          
          {/* Links */}
          <div className="flex items-center space-x-6">
            <a 
              href="#" 
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Read CV</span>
            </a>
            
            <a 
              href="#" 
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
            
            <a 
              href="#" 
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
          
          {/* Copyright */}
          <div className="text-sm text-gray-500 dark:text-gray-400">
            ©2025. Design & Code by Me. v1.7
            <br />
            <span className="text-xs">
              To switch between light/dark mode, change your system preferences.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}