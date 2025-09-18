import React, { useState, useEffect, useMemo } from 'react';
import { X, Trophy, Users, Clock } from 'lucide-react';

const LeaderboardModal = ({ isOpen, onClose, initialCommunity, userCommunities, leaderboardsByCommunity, themeClasses }) => {
    const [activeTab, setActiveTab] = useState('Overall');

    useEffect(() => {
        if (isOpen) {
            setActiveTab(initialCommunity || 'Overall');
        }
    }, [isOpen, initialCommunity]);

    const overallLeaderboard = useMemo(() => {
        const userScores = {};
        if (!leaderboardsByCommunity) return [];

        Object.entries(leaderboardsByCommunity).forEach(([communityName, leaderboard]) => {
            leaderboard.forEach(player => {
                if (!userScores[player.name]) {
                    userScores[player.name] = {
                        name: player.name,
                        totalPoints: 0,
                        avatar: player.avatar,
                        communities: new Set(),
                    };
                }
                userScores[player.name].totalPoints += player.points;
                userScores[player.name].communities.add(communityName);
            });
        });

        return Object.values(userScores)
            .map(player => ({ ...player, communitiesCount: player.communities.size }))
            .sort((a, b) => b.totalPoints - a.totalPoints);
    }, [leaderboardsByCommunity]);

    if (!isOpen) return null;

    const tabs = ['Overall', ...(Array.isArray(userCommunities) ? userCommunities : [])];

    const currentLeaderboardData = activeTab === 'Overall'
        ? overallLeaderboard
        : (leaderboardsByCommunity && leaderboardsByCommunity[activeTab])
            ? [...leaderboardsByCommunity[activeTab]].sort((a, b) => b.points - a.points)
            : [];

    const getRankContent = (index) => {
        const rank = index + 1;
        const rankColors = {
            1: 'text-yellow-400',
            2: 'text-gray-400',
            3: 'text-orange-400',
        };

        if (rank <= 3) {
            return (
                <div className="flex items-center justify-center space-x-1">
                    <Trophy className={`w-5 h-5 ${rankColors[rank]}`} />
                    <span className={`text-lg font-bold ${rankColors[rank]}`}>{rank}</span>
                </div>
            );
        }
        return <span className={`text-lg font-bold ${themeClasses.text}`}>{rank}</span>;
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-end justify-center z-50 animate-fade-in">
            <div className={`w-full max-w-md h-[85%] ${themeClasses.cardBg} rounded-t-3xl p-4 flex flex-col animate-slide-up`}>
                <div className="flex-shrink-0">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className={`text-xl font-bold ${themeClasses.text}`}>Rankings</h2>
                        <button onClick={onClose} className={`${themeClasses.hover} p-2 rounded-full`}>
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                    <div className={`flex space-x-2 border-b-2 ${themeClasses.border} mb-4 overflow-x-auto`}>
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-3 py-2 text-sm font-semibold transition-colors duration-300 whitespace-nowrap ${activeTab === tab ? `border-b-2 border-blue-500 ${themeClasses.text}` : themeClasses.textSecondary}`}
                            >
                                {tab === 'Overall' ? 'Overall' : tab.split(' ')[0]}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-y-auto space-y-3 flex-1">
                    {currentLeaderboardData.map((player, index) => (
                        <div key={`${activeTab}-${player.name}`} className={`flex items-center p-3 rounded-xl ${player.name === 'You' ? (themeClasses.bg === 'bg-slate-900' ? 'bg-blue-900/50' : 'bg-blue-100') : ''}`}>
                            <div className="w-16 text-center">{getRankContent(index)}</div>
                            <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mx-3">{player.avatar}</div>
                            <div className="flex-1">
                                <p className={`font-semibold ${themeClasses.text}`}>{player.name}</p>
                                <div className={`flex items-center space-x-4 text-sm mt-1 ${themeClasses.textSecondary}`}>
                                    {activeTab === 'Overall' ? (
                                        <>
                                            <span className="flex items-center"><Trophy className="w-4 h-4 mr-1 text-yellow-500" /> {player.totalPoints}</span>
                                            <span className="flex items-center"><Users className="w-4 h-4 mr-1 text-blue-500" /> {player.communitiesCount} communities</span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="flex items-center"><Trophy className="w-4 h-4 mr-1 text-yellow-500" /> {player.points}</span>
                                            <span className="flex items-center"><Clock className="w-4 h-4 mr-1 text-blue-500" /> {player.streak} days</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LeaderboardModal;

