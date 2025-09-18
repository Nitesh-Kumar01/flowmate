import React from 'react';
import { Play } from 'lucide-react';

const ContentLibrary = ({
  themeClasses = {},
  contentLibrary = { podcasts: [], meditations: [], learning: [] },
  playAudio,
  selectedCategory,
  setSelectedCategory
}) => {
  const categories = ['all', 'podcasts', 'meditations', 'learning'];

  const getFilteredContent = () => {
    if (selectedCategory === 'all') {
      return [
        ...contentLibrary.podcasts.map(item => ({ ...item, type: 'podcast' })),
        ...contentLibrary.meditations.map(item => ({ ...item, type: 'meditation' })),
        ...contentLibrary.learning.map(item => ({ ...item, type: 'learning' }))
      ];
    }
    return contentLibrary[selectedCategory]?.map(item => ({ ...item, type: selectedCategory })) || [];
  };

  const filteredContent = getFilteredContent();

  return (
    <div className="p-6">
      <div className="flex space-x-2 mb-4 overflow-x-auto">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === category
                ? 'bg-blue-500 text-white'
                : (themeClasses.bg === 'bg-slate-900' ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredContent.map(item => (
          <div
            key={`${item.type}-${item.id}`}
            className={`${themeClasses.cardBg} rounded-xl p-4 border ${themeClasses.border} hover:shadow-md transition-all cursor-pointer`}
            onClick={() => playAudio(item)}
          >
            <div className="flex items-start space-x-4">
              <div className="text-3xl">{item.thumbnail}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`font-semibold ${themeClasses.text} transition-colors duration-300`}>{item.title}</h3>
                  <span className={`text-sm ${themeClasses.textSecondary} transition-colors duration-300`}>{item.duration}</span>
                </div>
                <p className={`text-sm ${themeClasses.textSecondary} mb-2 transition-colors duration-300`}>{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    item.level
                      ? 'bg-purple-100 text-purple-800'
                      : item.type === 'podcast'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-green-100 text-green-800'
                  }`}>
                    {item.level || item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </span>
                  <Play className="w-5 h-5 text-blue-500" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentLibrary;

