import React, { useState, useEffect } from 'react';

const CommunityBackground = ({ communities, darkMode, communityBackgrounds }) => {
    const [currentBgIndex, setCurrentBgIndex] = useState(0);

    // Ensure communities is an array before mapping
    const safeCommunities = Array.isArray(communities) ? communities : [];

    const activeBackgrounds = safeCommunities.length > 0
        ? safeCommunities.map(c => communityBackgrounds[c]).filter(Boolean)
        : [darkMode ? "https://placehold.co/600x1200/0f172a/94a3b8?text=CommuteLearn" : "https://placehold.co/600x1200/f1f5f9/64748b?text=CommuteLearn"];

    useEffect(() => {
        if (activeBackgrounds.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentBgIndex(prev => (prev + 1) % activeBackgrounds.length);
        }, 5000); // Change background every 5 seconds

        return () => clearInterval(interval);
    }, [activeBackgrounds.length]);

    return (
        <div className="absolute inset-0 -z-10 overflow-hidden">
            {activeBackgrounds.map((bg, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === currentBgIndex ? 'opacity-100' : 'opacity-0'}`}
                    style={{ backgroundImage: `url(${bg})` }}
                />
            ))}
            <div className={`absolute inset-0 ${darkMode ? 'bg-slate-900/80' : 'bg-slate-100/80'}`}></div>
        </div>
    );
};

export default CommunityBackground;

