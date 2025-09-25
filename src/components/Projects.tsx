import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Lettria',
      description: '2-year apprenticeship as a Graphic/UI designer providing designs for both the marketing and product teams.',
      details: 'My the biggest task was redesigning the whole website to give it a new modern feel. It took me less than a month to design and develop the website using Webflow.',
      services: 'Illustrations, UX research, UI design',
      year: '2024',
      link: "Lettria's website",
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      gradient: 'from-orange-400 via-pink-400 to-purple-500'
    },
    {
      id: 2,
      title: 'Lesser',
      description: 'A mobile app that rewards recyclers.',
      details: 'First, I worked with the founders to define the user journey and flows. Then, I improved the existing design while also working on designing new features.',
      services: 'UX/UI',
      year: '2025',
      link: "Lesser's website",
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      gradient: 'from-teal-400 to-blue-500'
    }
  ];

  return (
    <section className="min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-20">
          {projects.map((project, index) => (
            <div key={project.id} className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Project Info */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {project.title}
                </h2>
                
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                  {project.details}
                </p>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Services</h3>
                    <p className="text-gray-600 dark:text-gray-400">{project.services}</p>
                  </div>
                  
                  <div className="flex items-center space-x-8">
                    <div>
                      <span className="text-gray-900 dark:text-white font-medium">{project.year}</span>
                    </div>
                    <a 
                      href="#" 
                      className="text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1"
                    >
                      <span>{project.link}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Visual */}
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className={`bg-gradient-to-br ${project.gradient} rounded-2xl p-8 shadow-2xl`}>
                  <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-gray-900">After</h4>
                        <div className="flex space-x-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm">
                        Not all data was created with AI in mind.
                      </p>
                      <button className="mt-4 bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg text-sm font-medium">
                        How it works →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}