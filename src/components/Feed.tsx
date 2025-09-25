import React from 'react';
import { Calendar, Heart, MessageCircle, Share } from 'lucide-react';

export default function Feed() {
  const posts = [
    {
      id: 1,
      date: 'Dec 15, 2024',
      title: 'Design System Updates',
      content: 'Just finished updating our design system with new color tokens and spacing guidelines. The consistency across our products is looking much better now.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      likes: 24,
      comments: 5
    },
    {
      id: 2,
      date: 'Dec 12, 2024',
      title: 'User Research Insights',
      content: 'Conducted 8 user interviews this week. Key finding: users want more visual feedback during the onboarding process. Time to iterate on those wireframes.',
      likes: 18,
      comments: 3
    },
    {
      id: 3,
      date: 'Dec 8, 2024',
      title: 'Webflow Workshop',
      content: 'Led a workshop on advanced Webflow techniques for the team. Amazing to see how quickly everyone picked up the interactions and animations.',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      likes: 31,
      comments: 8
    }
  ];

  return (
    <section className="min-h-screen py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
          Recent Updates
        </h2>
        
        <div className="space-y-8">
          {posts.map((post) => (
            <article 
              key={post.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {post.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                {post.content}
              </p>
              
              {post.image && (
                <div className="mb-4">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                </div>
              )}
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="flex items-center space-x-6">
                  <button className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  
                  <button className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                </div>
                
                <button className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                  <Share className="w-5 h-5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}