import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play, Pause, SkipForward, SkipBack, Volume2, Users, Trophy, Target,
  Zap, Star, Award, Clock, BookOpen, Headphones, Settings,
  Plus, Check, X, MessageCircle, Send, Heart, Download,
  Home, ListTodo, Bot, User, Moon, Sun, ArrowRight,
  Gamepad2, Dumbbell, LogOut
} from 'lucide-react';

// Import Pages
import OnboardingScreen from './pages/OnboardingScreen.jsx';
import HomeDashboard from './pages/HomeDashboard.jsx';
import ContentLibrary from './pages/ContentLibrary.jsx';
import CommunityChat from './pages/CommunityChat.jsx';
import AIChatbot from './pages/AIChatbot.jsx';
import TodoList from './pages/TodoList.jsx';

// Import Components
import LeaderboardModal from './components/LeaderboardModal.jsx';
import CommunityBackground from './components/CommunityBackground.jsx';
import AudioPlayer from './components/AudioPlayer.jsx';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('onboarding');
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState({
    name: '',
    goals: [],
    selectedCommunities: [],
    streak: 15,
    totalPoints: 2120,
    badges: ['Early Bird', 'Streak Master', 'Knowledge Seeker'],
    level: 3
  });

  const [audioPlayer, setAudioPlayer] = useState({
    isPlaying: false,
    currentTrack: null,
    progress: 30,
    currentTime: '3:42',
    totalTime: '12:34'
  });

  const [activeTab, setActiveTab] = useState('home');
  const [todos, setTodos] = useState([
    { id: 1, text: 'Complete React Hooks lesson', completed: false, points: 50 },
    { id: 2, text: 'Meditate for 10 minutes', completed: true, points: 30 },
    { id: 3, text: 'Listen to productivity podcast', completed: false, points: 40 }
  ]);
  const [newTodo, setNewTodo] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsMenuRef = useRef(null);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [initialLeaderboardCommunity, setInitialLeaderboardCommunity] = useState(null);

  // AI Chatbot state
  const [aiChatMessages, setAiChatMessages] = useState([
    {
      id: 1,
      isUser: false,
      message: "Hi! I'm your AI learning assistant. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [aiChatInput, setAiChatInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Theme classes
  const themeClasses = useMemo(() => ({
    bg: darkMode ? 'bg-slate-900' : 'bg-slate-100',
    cardBg: darkMode ? 'bg-slate-800/70 backdrop-blur-xl' : 'bg-white/70 backdrop-blur-xl',
    text: darkMode ? 'text-white' : 'text-gray-900',
    textSecondary: darkMode ? 'text-gray-400' : 'text-gray-600',
    border: darkMode ? 'border-gray-700/50' : 'border-gray-200/80',
    input: darkMode ? 'bg-gray-700/80 text-white border-gray-600' : 'bg-white/80 text-gray-900 border-gray-300',
    hover: darkMode ? 'hover:bg-gray-700/60' : 'hover:bg-gray-100/60'
  }), [darkMode]);


  // Close settings menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (settingsMenuRef.current && !settingsMenuRef.current.contains(event.target)) {
        setIsSettingsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Initialize sample community data
  useEffect(() => {
    if (user.goals.length > 0 && currentScreen !== 'onboarding') {
      setChatMessages([
        { id: 1, user: 'Alex Chen', message: 'Just finished the React Hooks lesson!', time: '10:30 AM', avatar: '👨‍💻' },
        { id: 2, user: 'Sarah Kim', message: 'Great job! The useState examples were helpful.', time: '10:32 AM', avatar: '👩‍🎓' }
      ]);
    }
  }, [user.goals, currentScreen]);


  // Functions
  const playAudio = (track) => {
    setAudioPlayer({ isPlaying: true, currentTrack: track, progress: 0, currentTime: '0:00', totalTime: track.duration });
  };

  const toggleAudio = () => {
    setAudioPlayer(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const addTodo = (e) => {
    e?.preventDefault();
    if (newTodo.trim()) {
      const newTask = { id: Date.now(), text: newTodo, completed: false, points: Math.floor(Math.random() * 50) + 20 };
      setTodos([...todos, newTask]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    const todo = todos.find(t => t.id === id);
    if (todo && !todo.completed) {
      setUser(prev => ({ ...prev, totalPoints: prev.totalPoints + todo.points }));
    }
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const sendMessage = (e) => {
    e?.preventDefault();
    if (newMessage.trim()) {
      const message = { id: Date.now(), user: 'You', message: newMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), avatar: '🚀' };
      setChatMessages([...chatMessages, message]);
      setNewMessage('');
    }
  };

  const openLeaderboard = (communityName) => {
    setInitialLeaderboardCommunity(communityName);
    setIsLeaderboardOpen(true);
  };

  const sendAiMessage = async (e) => {
    e?.preventDefault();
    if (aiChatInput.trim()) {
      const userMessage = { id: Date.now(), isUser: true, message: aiChatInput, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setAiChatMessages(prev => [...prev, userMessage]);
      setAiChatInput('');
      setIsAiTyping(true);

      setTimeout(() => {
        const aiResponses = ["That's a great question!", "I can help with that.", "Let's break that down."];
        const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
        const aiMessage = { id: Date.now() + 1, isUser: false, message: randomResponse, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
        setAiChatMessages(prev => [...prev, aiMessage]);
        setIsAiTyping(false);
      }, 1500);
    }
  };


  // Main App Content Component
  const MainApp = () => {
    const renderContent = () => {
      switch (activeTab) {
        case 'home':
          return <HomeDashboard user={user} themeClasses={themeClasses} openLeaderboard={openLeaderboard} />;
        case 'learn':
          return <ContentLibrary themeClasses={themeClasses} playAudio={playAudio} />;
        case 'todos':
           return <TodoList
              themeClasses={themeClasses}
              todos={todos}
              addTodo={addTodo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              newTodo={newTodo}
              setNewTodo={setNewTodo}
            />;
        case 'community':
          return <CommunityChat
              user={user}
              themeClasses={themeClasses}
              chatMessages={chatMessages}
              newMessage={newMessage}
              setNewMessage={setNewMessage}
              sendMessage={sendMessage}
              openLeaderboard={openLeaderboard}
            />;
        case 'ai':
          return <AIChatbot
              themeClasses={themeClasses}
              aiChatMessages={aiChatMessages}
              isAiTyping={isAiTyping}
              aiChatInput={aiChatInput}
              setAiChatInput={setAiChatInput}
              sendAiMessage={sendAiMessage}
            />;
        default:
          return <HomeDashboard user={user} themeClasses={themeClasses} openLeaderboard={openLeaderboard} />;
      }
    };

    return (
      <div className={`${themeClasses.bg} ${themeClasses.text} min-h-screen flex flex-col relative overflow-hidden transition-colors duration-300`}>
        <CommunityBackground communities={user.selectedCommunities} darkMode={darkMode} />
        <LeaderboardModal isOpen={isLeaderboardOpen} onClose={() => setIsLeaderboardOpen(false)} initialCommunity={initialLeaderboardCommunity} userCommunities={user.selectedCommunities} themeClasses={themeClasses} />

        <div className="max-w-md mx-auto relative pb-20 min-h-screen flex flex-col w-full z-10">
          {/* Header */}
          <header className={`flex justify-between items-center p-6 ${themeClasses.cardBg} border-b ${themeClasses.border} sticky top-0 z-20 transition-colors duration-300`}>
            <button onClick={() => setActiveTab('home')}>
              <Headphones className={`w-8 h-8 ${themeClasses.text} transition-colors duration-300`} />
            </button>
            <div className="flex items-center space-x-4">
              <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-full ${themeClasses.hover}`}>
                {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-indigo-900" />}
              </button>
              <div className="relative" ref={settingsMenuRef}>
                <button onClick={() => setIsSettingsOpen(!isSettingsOpen)} className={`p-2 rounded-full ${themeClasses.hover}`}>
                  <Settings className={`w-6 h-6 ${themeClasses.text} transition-colors duration-300`} />
                </button>
                {isSettingsOpen && (
                  <div className={`absolute right-0 mt-2 w-48 ${themeClasses.cardBg} rounded-lg shadow-xl z-20 border ${themeClasses.border} transition-colors duration-300`}>
                    <div className="py-1">
                      <a href="#" className={`flex items-center px-4 py-2 text-sm ${themeClasses.text} ${themeClasses.hover} transition-colors duration-300`}>
                        <User className="w-4 h-4 mr-3" /> My Profile
                      </a>
                      <a href="#" className={`flex items-center px-4 py-2 text-sm ${themeClasses.text} ${themeClasses.hover} transition-colors duration-300`}>
                        <LogOut className="w-4 h-4 mr-3" /> Sign Out
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto">
            {renderContent()}
          </main>

          {/* Audio Player */}
          {audioPlayer.currentTrack && <AudioPlayer audioPlayer={audioPlayer} toggleAudio={toggleAudio} themeClasses={themeClasses} />}

          {/* Bottom Nav */}
          <nav className={`fixed bottom-0 left-0 right-0 ${themeClasses.cardBg} border-t ${themeClasses.border} shadow-lg z-40 transition-colors duration-300`}>
            <div className="flex justify-around items-center h-16 max-w-md mx-auto">
              <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center justify-center space-y-1 transition-colors ${activeTab === 'home' ? 'text-blue-500' : themeClasses.textSecondary}`}>
                <Home className="w-6 h-6" /> <span className="text-xs">Home</span>
              </button>
              <button onClick={() => setActiveTab('learn')} className={`flex flex-col items-center justify-center space-y-1 transition-colors ${activeTab === 'learn' ? 'text-blue-500' : themeClasses.textSecondary}`}>
                <BookOpen className="w-6 h-6" /> <span className="text-xs">Learn</span>
              </button>
              <button onClick={() => setActiveTab('todos')} className={`flex flex-col items-center justify-center space-y-1 transition-colors ${activeTab === 'todos' ? 'text-blue-500' : themeClasses.textSecondary}`}>
                <ListTodo className="w-6 h-6" /> <span className="text-xs">Tasks</span>
              </button>
              <button onClick={() => setActiveTab('community')} className={`flex flex-col items-center justify-center space-y-1 transition-colors ${activeTab === 'community' ? 'text-blue-500' : themeClasses.textSecondary}`}>
                <Users className="w-6 h-6" /> <span className="text-xs">Community</span>
              </button>
              <button onClick={() => setActiveTab('ai')} className={`flex flex-col items-center justify-center space-y-1 transition-colors ${activeTab === 'ai' ? 'text-blue-500' : themeClasses.textSecondary}`}>
                <Bot className="w-6 h-6" /> <span className="text-xs">AI</span>
              </button>
            </div>
          </nav>
        </div>
      </div>
    );
  };


  if (currentScreen === 'onboarding') {
    return <OnboardingScreen user={user} setUser={setUser} setCurrentScreen={setCurrentScreen} />;
  }

  return <MainApp />;
};

export default App;

