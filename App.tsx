
import React, { useState } from 'react';
import { AppView, Character, Shot, VisualStyle } from './types';
import ScriptingView from './components/ScriptingView';
import ReferenceView from './components/ReferenceView';
import StoryboardView from './components/StoryboardView';
import StyleLockerView from './components/StyleLockerView';
import ConsistencyView from './components/ConsistencyView';
import PreviewView from './components/PreviewView';
import ExportView from './components/ExportView';

const ChineseKnot: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M50 5 L55 15 L45 15 Z" fill="#ffd700" />
    <rect x="48" y="15" width="4" height="10" fill="#ffd700" />
    <path d="M30 30 Q50 10 70 30 Q90 50 70 70 Q50 90 30 70 Q10 50 30 30 Z" fill="none" stroke="currentColor" strokeWidth="4" />
    <path d="M40 40 L60 60 M60 40 L40 60" stroke="currentColor" strokeWidth="3" />
    <circle cx="50" cy="50" r="5" fill="currentColor" />
    <path d="M30 70 L20 95 M70 70 L80 95" stroke="currentColor" strokeWidth="2" opacity="0.8" />
  </svg>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.SCRIPTING);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [shots, setShots] = useState<Shot[]>([]);
  const [visualStyle, setVisualStyle] = useState<VisualStyle>({
    mode: 'realistic',
    lighting: '自然散射光',
    colorScheme: '暖色调',
    grainIntensity: 20
  });

  const menuItems = [
    { id: AppView.SCRIPTING, label: '剧本创作', icon: '✍️' },
    { id: AppView.REFERENCE, label: '素材参考', icon: '🖼️' },
    { id: AppView.STORYBOARD, label: '智能分镜', icon: '🎬' },
    { id: AppView.STYLE_LOCKER, label: '风格锁定', icon: '🎨' },
    { id: AppView.CONSISTENCY, label: '角色一致性', icon: '👥' },
    { id: AppView.PREVIEW, label: '视频预览', icon: '📽️' },
    { id: AppView.EXPORT, label: '导出发布', icon: '📤' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Sidebar - Now white with red accents */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col z-20 shadow-sm">
        <div className="p-8 text-center border-b border-gray-50">
          <h1 className="text-xl font-bold text-red-600 tracking-wider" style={{ fontFamily: 'Zhi Mang Xing' }}>
            CBEC 视觉工作室
          </h1>
          <div className="text-[10px] text-gray-400 mt-1 font-bold">2026 贺岁专业版</div>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                currentView === item.id 
                  ? 'bg-red-50 text-red-600 shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-semibold text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 text-center text-[10px] text-gray-300">
          © 2026 CBEC Vision Studio
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col h-full bg-gray-50/50">
        {/* Top Header - Shallow Red */}
        <header className="h-14 bg-red-500/90 backdrop-blur-md flex items-center justify-between px-8 shadow-sm">
          <div className="flex items-center space-x-2">
            <span className="text-white/80 text-xs font-bold">工作区 /</span>
            <span className="text-white text-sm font-bold">
              {menuItems.find(m => m.id === currentView)?.label}
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-white">
              <ChineseKnot className="w-6 h-6 mr-1.5 text-yellow-300" />
              <span className="text-xl font-bold tracking-tight" style={{ fontFamily: 'Zhi Mang Xing' }}>2026</span>
            </div>
            <div className="h-6 w-px bg-white/20"></div>
            <button className="text-white/90 hover:text-white transition-colors">
              <span className="text-sm font-bold">退出系统</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          {/* Subtle watermark */}
          <div className="absolute inset-0 opacity-[0.01] pointer-events-none flex items-center justify-center">
             <span className="text-[30rem] font-bold text-black" style={{ fontFamily: 'Zhi Mang Xing' }}>CBEC</span>
          </div>

          <div className="max-w-6xl mx-auto space-y-8 relative z-10">
            {currentView === AppView.SCRIPTING && <ScriptingView />}
            {currentView === AppView.REFERENCE && (
              <ReferenceView shots={shots} setShots={setShots} />
            )}
            {currentView === AppView.STORYBOARD && (
              <StoryboardView shots={shots} setShots={setShots} style={visualStyle} />
            )}
            {currentView === AppView.STYLE_LOCKER && (
              <StyleLockerView style={visualStyle} setStyle={setVisualStyle} />
            )}
            {currentView === AppView.CONSISTENCY && (
              <ConsistencyView characters={characters} setCharacters={setCharacters} />
            )}
            {currentView === AppView.PREVIEW && <PreviewView shots={shots} />}
            {currentView === AppView.EXPORT && <ExportView shots={shots} />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
