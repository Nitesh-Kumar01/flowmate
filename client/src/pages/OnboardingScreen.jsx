import React, { useState, useEffect, useRef } from 'react';
import {
  Headphones, Gamepad2, Dumbbell, Trophy, BookOpen, Volume2, Target, Check
} from 'lucide-react';

const OnboardingScreen = ({ user = { name: '', goals: [], selectedCommunities: [] }, setUser, setCurrentScreen }) => {
  const [onboardingStep, setOnboardingStep] = useState(0);
  const nameInputRef = useRef(null);

  // Sample data
  const goalOptions = [
    { id: 'coding', title: 'Learn to Code', icon: '💻', community: 'Coding Commuters' },
    { id: 'speaking', title: 'Improve Public Speaking', icon: '🎤', community: 'Speaker\'s Circle' },
    { id: 'mindfulness', title: 'Meditation & Mindfulness', icon: '🧘', community: 'Mindful Travelers' },
    { id: 'knowledge', title: 'General Knowledge', icon: '📚', community: 'Knowledge Seekers' },
    { id: 'business', title: 'Business Skills', icon: '💼', community: 'Business Builders' },
    { id: 'health', title: 'Health & Fitness', icon: '💪', community: 'Wellness Warriors' }
  ];

  const [currentLogoIndex, setCurrentLogoIndex] = useState(0);
  const logos = [
    <Headphones key="headphones" className="w-10 h-10 text-white" />,
    <Gamepad2 key="gamepad" className="w-10 h-10 text-white" />,
    <Dumbbell key="fitness" className="w-10 h-10 text-white" />,
    <Trophy key="sports" className="w-10 h-10 text-white" />,
    <BookOpen key="books" className="w-10 h-10 text-white" />,
    <Volume2 key="audio" className="w-10 h-10 text-white" />
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLogoIndex(prevIndex => (prevIndex + 1) % logos.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [logos.length]);

  // Keep focus on the onboarding name input
  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, [onboardingStep]);


  const handleNextStep = () => {
    if (onboardingStep < 2) {
      setOnboardingStep(onboardingStep + 1);
    } else {
      setCurrentScreen('dashboard');
    }
  };

  const handleGoalToggle = (goal) => {
    setUser(prev => ({
      ...prev,
      goals: prev.goals.find(g => g.id === goal.id)
        ? prev.goals.filter(g => g.id !== goal.id)
        : [...prev.goals, goal]
    }));
  };

  const handleCommunitySelect = (communityName) => {
    setUser(prev => ({
      ...prev,
      selectedCommunities: prev.selectedCommunities.includes(communityName)
        ? prev.selectedCommunities.filter(c => c !== communityName)
        : [...prev.selectedCommunities, communityName]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-800 to-indigo-900 p-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative Background Elements */}
      <Target size={128} className="absolute -top-4 -left-4 text-white/10 animate-[spin_20s_linear_infinite]" />
      <Dumbbell size={150} className="absolute top-1/4 -right-10 text-white/10 animate-gentle-float" />
      <Headphones size={140} className="absolute bottom-4 -left-8 text-white/10 animate-gentle-float-reverse" />
      <span className="absolute top-[20%] left-[10%] text-white/10 text-lg font-semibold animate-gentle-float [animation-delay:2s]">Learn</span>
      <span className="absolute top-[30%] right-[15%] text-white/10 text-lg font-semibold animate-gentle-float-reverse [animation-delay:1s]">Grow</span>
      <span className="absolute bottom-[25%] left-[20%] text-white/10 text-lg font-semibold animate-gentle-float">Focus</span>
      <span className="absolute bottom-[15%] right-[10%] text-white/10 text-lg font-semibold animate-gentle-float-reverse [animation-delay:3s]">Achieve</span>


      <div className="max-w-md w-full mx-auto z-10">
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2">
            {[0, 1, 2].map(step => (
              <div
                key={step}
                className={`w-3 h-3 rounded-full ${
                  step <= onboardingStep ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {onboardingStep === 0 && (
          <>
            <div className="text-center mb-8">
               <div className="bg-white/10 backdrop-blur-sm rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center relative overflow-hidden">
                 {logos.map((logo, index) => (
                   <div
                     key={index}
                     className={`absolute inset-0 transition-opacity duration-1000 flex items-center justify-center ${
                       currentLogoIndex === index ? 'opacity-100' : 'opacity-0'
                     }`}
                   >
                     {logo}
                   </div>
                 ))}
               </div>
              <h1 className="text-3xl font-bold text-white mb-2">CommuteLearn</h1>
              <p className="text-blue-200">Transform your commute into productive time</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6 text-center">
              <h2 className="text-xl font-semibold text-white mb-2">Welcome!</h2>
              <p className="text-blue-200 mb-4">Let's personalize your learning journey</p>
              <input
                type="text"
                ref={nameInputRef}
                placeholder="Enter your name"
                value={user.name}
                onChange={(e) => setUser(prev => ({ ...prev, name: e.target.value }))}
                className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-blue-200 border-none outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
          </>
        )}

        {onboardingStep === 1 && (
          <>
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-white mb-2">Choose Your Goals</h1>
              <p className="text-blue-200">Select what you want to learn or improve</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
              <div className="grid grid-cols-2 gap-3">
                {goalOptions.map(goal => (
                  <button
                    key={goal.id}
                    onClick={() => handleGoalToggle(goal)}
                    className={`p-4 rounded-xl text-left transition-all transform hover:scale-105 cursor-pointer ${
                      user.goals.find(g => g.id === goal.id)
                        ? 'bg-blue-500 text-white shadow-lg'
                        : 'bg-white/10 text-blue-100 hover:bg-white/20'
                    }`}
                  >
                    <div className="text-2xl mb-2">{goal.icon}</div>
                    <div className="text-sm font-medium">{goal.title}</div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {onboardingStep === 2 && (
          <>
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-white mb-2">Join Communities</h1>
              <p className="text-blue-200">Connect with people who share your goals</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
              <div className="space-y-4">
                {user.goals.map(goal => (
                  <div
                    key={goal.id}
                    className="bg-white/10 rounded-xl p-4 cursor-pointer transition-all hover:bg-white/20"
                    onClick={() => handleCommunitySelect(goal.community)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{goal.icon}</div>
                        <div>
                          <h3 className="font-semibold text-white">{goal.community}</h3>
                          <p className="text-sm text-blue-200">Based on: {goal.title}</p>
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        user.selectedCommunities.includes(goal.community)
                          ? 'bg-blue-500 border-blue-500'
                          : 'border-white/50'
                      }`}>
                        {user.selectedCommunities.includes(goal.community) && (
                          <Check className="w-4 h-4 text-white" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <button
          onClick={handleNextStep}
          disabled={
            (onboardingStep === 0 && !user.name.trim()) ||
            (onboardingStep === 1 && user.goals.length === 0) ||
            (onboardingStep === 2 && user.selectedCommunities.length === 0)
          }
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all transform hover:scale-105 cursor-pointer"
        >
          {onboardingStep === 2 ? 'Start Learning!' : 'Continue'}
        </button>
      </div>
    </div>
  );
};

export default OnboardingScreen;

