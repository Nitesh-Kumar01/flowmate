import React, { useRef, useEffect } from 'react';
import { Users, Send } from 'lucide-react';

const CommunityChat = ({
  themeClasses = {},
  user = { selectedCommunities: [] },
  chatMessages = [],
  newMessage,
  setNewMessage,
  sendMessage,
  openLeaderboard
}) => {
  const newMessageInputRef = useRef(null);

  // Keep focus on the community chat input
  useEffect(() => {
    if (newMessageInputRef.current) {
      newMessageInput-ref.current.focus();
    }
  }, [newMessage]);

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className={`text-2xl font-bold ${themeClasses.text} transition-colors duration-300`}>{user.selectedCommunities[0] || 'Community'}</h2>
          <p className={`text-sm ${themeClasses.textSecondary} transition-colors duration-300`}>Welcome!</p>
        </div>
        <button onClick={() => openLeaderboard(user.selectedCommunities[0])} className={`text-blue-500 font-semibold text-sm ${themeClasses.hover} px-3 py-1 rounded-full`}>View Leaderboard</button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 -mr-2 mb-4">
        {chatMessages.map(msg => (
          <div key={msg.id} className={`flex ${msg.user === 'You' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex items-start space-x-2 ${msg.user === 'You' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xl">{msg.avatar}</div>
              <div className={`p-3 rounded-xl max-w-[80%] transition-colors duration-300 ${
                msg.user === 'You' ? 'bg-blue-500 text-white' : `${themeClasses.cardBg} ${themeClasses.text}`
              }`}>
                <div className={`flex items-center justify-between mb-1 ${msg.user === 'You' ? 'flex-row-reverse' : ''}`}>
                  <span className={`font-semibold text-xs transition-colors duration-300 ${msg.user === 'You' ? 'text-blue-200' : themeClasses.textSecondary}`}>{msg.user}</span>
                  <span className={`text-xs transition-colors duration-300 ${msg.user === 'You' ? 'text-blue-200' : themeClasses.textSecondary}`}>{msg.time}</span>
                </div>
                <p>{msg.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="flex space-x-2">
        <input
          type="text"
          ref={newMessageInputRef}
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className={`flex-1 p-3 rounded-xl outline-none ${themeClasses.input} transition-colors duration-300`}
        />
        <button type="submit" aria-label="Send message" className="bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-600 transition-colors">
          <Send className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
};

export default CommunityChat;

