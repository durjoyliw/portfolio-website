import React from 'react';
import { MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Profile */}
          <div className="text-center md:text-left">
            <div className="mb-8">
              <img
                src="https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
                alt="Profile"
                className="w-32 h-32 rounded-full mx-auto md:mx-0 object-cover border-4 border-white dark:border-gray-800 shadow-lg"
              />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Maryam Eusman
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">
              Product Designer
            </p>
            
            <div className="inline-flex items-center space-x-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full mb-6">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Open to work</span>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              A <span className="text-blue-600 dark:text-blue-400">multilingual</span> designer with a background in art direction, front-end development, and product management. With +3 years' experience across startups in Europe and the Middle East, I have learned to balance user needs with business goals.
            </p>
            
            <div className="flex items-center justify-center md:justify-start text-gray-500 dark:text-gray-400">
              <MapPin className="w-4 h-4 mr-2" />
              <span>Paris, France</span>
            </div>
          </div>

          {/* Right Column - Current Activities */}
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Current Activities
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Playing</h3>
                <p className="text-gray-600 dark:text-gray-400">Dishonored 2</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Reading</h3>
                <p className="text-gray-600 dark:text-gray-400">Never Lie — Freida McFadden</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Next in watchlist</h3>
                <p className="text-gray-600 dark:text-gray-400">The Bear</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Crafting</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  A website about <span className="text-blue-600 dark:text-blue-400">constellations ↗</span>
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">On repeat</h3>
                <div className="bg-blue-600 rounded-lg p-4 text-white mt-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">GEMINI</p>
                      <p className="text-sm opacity-90">BLK ODYSSY, Jackie Giroux</p>
                      <p className="text-xs opacity-75">Preview</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-xs">⏸</span>
                      </button>
                      <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-xs">▶</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}