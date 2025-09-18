import React from 'react';
import { Clock, Trophy, User, Award, Zap, Target, Users } from 'lucide-react';

const HomeDashboard = ({
  themeClasses = {},
  user = { name: '', streak: 0, totalPoints: 0, level: 1, badges: [], selectedCommunities: [] },
  dailyQuote = { quote: '', author: '' },
  openLeaderboard
}) => {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={`text-2xl font-bold ${themeClasses.text} transition-colors duration-300`}>Welcome back, {user.name}!</h1>
          <p className={`text-sm ${themeClasses.textSecondary} transition-colors duration-300`}>Your learning journey continues.</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className={`p-2 rounded-xl flex items-center space-x-2 ${themeClasses.cardBg} transition-colors duration-300`}>
            <Clock className="w-5 h-5 text-blue-500" />
            <span className={`font-semibold ${themeClasses.text} transition-colors duration-300`}>{user.streak}</span>
          </div>
          <div className={`p-2 rounded-xl flex items-center space-x-2 ${themeClasses.cardBg} transition-colors duration-300`}>
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className={`font-semibold ${themeClasses.text} transition-colors duration-300`}>{user.totalPoints}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className={`p-4 rounded-2xl ${themeClasses.cardBg} border ${themeClasses.border} transition-colors duration-300`}>
          <div className="flex items-center space-x-2 mb-2">
            <User className="w-5 h-5 text-purple-500" />
            <h3 className={`font-semibold ${themeClasses.text} transition-colors duration-300`}>Your Level</h3>
          </div>
          <div className={`text-2xl font-bold ${themeClasses.text} transition-colors duration-300`}>{user.level}</div>
          <p className={`text-sm ${themeClasses.textSecondary} transition-colors duration-300`}>Knowledge Seeker</p>
        </div>
        <div className={`p-4 rounded-2xl ${themeClasses.cardBg} border ${themeClasses.border} transition-colors duration-300`}>
          <div className="flex items-center space-x-2 mb-2">
            <Award className="w-5 h-5 text-green-500" />
            <h3 className={`font-semibold ${themeClasses.text} transition-colors duration-300`}>Badges</h3>
          </div>
          <div className="flex flex-wrap gap-1">
            {user.badges.map((badge, index) => (
              <span key={index} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">{badge}</span>
            ))}
          </div>
        </div>
      </div>
      
      <div className={`p-4 rounded-2xl ${themeClasses.cardBg} border ${themeClasses.border} mb-6 text-center`}>
        <Zap className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
        <p className={`italic ${themeClasses.text}`}>"{dailyQuote.quote}"</p>
        <p className={`text-sm mt-2 font-semibold ${themeClasses.textSecondary}`}>- {dailyQuote.author}</p>
      </div>

      <h2 className={`text-xl font-bold mb-4 ${themeClasses.text} transition-colors duration-300`}>Daily Goal</h2>
      <div className={`p-4 rounded-2xl flex items-center justify-between ${themeClasses.cardBg} border ${themeClasses.border} mb-6 transition-colors duration-300`}>
        <div className="flex items-center space-x-4">
          <Target className="w-6 h-6 text-blue-500" />
          <div>
            <h3 className={`font-semibold ${themeClasses.text} transition-colors duration-300`}>Listen to one lesson</h3>
            <p className={`text-sm ${themeClasses.textSecondary} transition-colors duration-300`}>Today's challenge</p>
          </div>
        </div>
        <button className="bg-blue-500 text-white text-sm px-4 py-2 rounded-full font-semibold hover:bg-blue-600 transition-colors">Go</button>
      </div>

      <h2 className={`text-xl font-bold mb-4 ${themeClasses.text} transition-colors duration-300`}>Your Communities</h2>
      <div className="space-y-4">
        {user.selectedCommunities.map((communityName, index) => (
          <div key={index} className={`p-4 rounded-2xl ${themeClasses.cardBg} border ${themeClasses.border} flex items-center justify-between transition-colors duration-300`}>
            <div className="flex items-center space-x-4">
              <Users className="w-6 h-6 text-orange-500" />
              <div>
                <h3 className={`font-semibold ${themeClasses.text} transition-colors duration-300`}>{communityName}</h3>
                <p className={`text-sm ${themeClasses.textSecondary} transition-colors duration-300`}>Connecting with others</p>
              </div>
            </div>
            <button onClick={() => openLeaderboard(communityName)} className={`text-blue-500 font-semibold text-sm ${themeClasses.hover} px-3 py-1 rounded-full`}>View</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeDashboard;

