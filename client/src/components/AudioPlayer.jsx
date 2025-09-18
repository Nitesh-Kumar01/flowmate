import React from 'react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';

const AudioPlayer = ({ audioPlayer, toggleAudio, themeClasses }) => {
  // If there's no track or the necessary data is missing, don't render anything.
  if (!audioPlayer || !audioPlayer.currentTrack) {
    return null;
  }

  const { currentTrack, isPlaying, progress, currentTime, totalTime } = audioPlayer;

  return (
    <div className={`fixed bottom-20 left-4 right-4 ${themeClasses.cardBg} rounded-2xl shadow-lg p-4 z-50 transition-colors duration-300`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex-1 mr-4">
          <h4 className={`font-semibold text-sm truncate ${themeClasses.text} transition-colors duration-300`}>{currentTrack.title}</h4>
          <p className={`text-xs ${themeClasses.textSecondary} transition-colors duration-300`}>{currentTrack.host || currentTrack.category}</p>
        </div>
        <div className={`text-xs ${themeClasses.textSecondary} transition-colors duration-300`}>
          {currentTime} / {totalTime}
        </div>
      </div>

      <div className={`w-full ${themeClasses.bg === 'bg-slate-900' ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-1 mb-4`}>
        <div
          className="bg-blue-500 h-1 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-center space-x-6">
        <button aria-label="Skip back">
            <SkipBack className={`w-5 h-5 ${themeClasses.textSecondary} cursor-pointer hover:text-gray-800 dark:hover:text-white transition-colors duration-300`} />
        </button>
        <button
          onClick={toggleAudio}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button aria-label="Skip forward">
            <SkipForward className={`w-5 h-5 ${themeClasses.textSecondary} cursor-pointer hover:text-gray-800 dark:hover:text-white transition-colors duration-300`} />
        </button>
      </div>
    </div>
  );
};

export default AudioPlayer;

