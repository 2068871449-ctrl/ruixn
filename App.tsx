
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, BookOpen, Activity, 
  MessageCircle, Thermometer, 
  Droplets, Sun, Calendar, 
  ChevronRight, FlaskConical,
  Bug, Info, Send
} from 'lucide-react';
import { REARING_DATA } from './constants';
import { LifeStage, ChatMessage } from './types';
import { getExpertAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<LifeStage>(LifeStage.LARVA);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: '您好！我是豆天蛾实验室养殖专家。关于室内养殖技术（如温控、饲料配方、病害防治等），有什么我可以帮您的？' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await getExpertAdvice(input);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  const activeData = REARING_DATA.find(d => d.stage === selectedStage)!;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } transition-all duration-300 bg-emerald-900 text-white flex flex-col z-20`}
      >
        <div className="p-4 flex items-center justify-between">
          {sidebarOpen && <h1 className="font-bold text-lg tracking-tight">C. bilineata Lab</h1>}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-emerald-800 rounded-lg"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2">
          {REARING_DATA.map((item) => (
            <button
              key={item.stage}
              onClick={() => setSelectedStage(item.stage)}
              className={`w-full flex items-center p-3 rounded-xl transition-all ${
                selectedStage === item.stage 
                  ? 'bg-emerald-700 text-white shadow-lg' 
                  : 'text-emerald-100 hover:bg-emerald-800'
              }`}
            >
              <span className="text-xl mr-3">{item.icon}</span>
              {sidebarOpen && <span className="font-medium">{item.stage}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-emerald-800">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-xs font-bold">EX</div>
            {sidebarOpen && (
              <div>
                <p className="text-sm font-semibold">专家控制台</p>
                <p className="text-xs text-emerald-300">在线状态</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between shadow-sm shrink-0">
          <div className="flex items-center space-x-2">
            <FlaskConical className="text-emerald-600" size={24} />
            <h2 className="text-xl font-bold text-slate-800">豆天蛾室内养殖技术指南</h2>
          </div>
          <div className="flex items-center space-x-4">
             <span className="flex items-center text-sm bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">
                <Activity size={14} className="mr-1" />
                实验室标准运行中
             </span>
          </div>
        </header>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Stage Overview Card */}
              <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full uppercase tracking-wider mb-2">
                      当前选定阶段
                    </span>
                    <h3 className="text-3xl font-extrabold text-slate-900 flex items-center">
                      {activeData.icon} {activeData.stage}
                    </h3>
                  </div>
                  <div className="flex flex-col items-end">
                     <span className="text-sm text-slate-400 font-medium">养殖周期</span>
                     <span className="text-lg font-bold text-emerald-600">{activeData.params.duration}</span>
                  </div>
                </div>
                
                <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                  {activeData.description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <ParamCard icon={<Thermometer className="text-orange-500" />} label="温度" value={activeData.params.temperature} />
                  <ParamCard icon={<Droplets className="text-blue-500" />} label="湿度" value={activeData.params.humidity} />
                  <ParamCard icon={<Sun className="text-yellow-500" />} label="光周期" value={activeData.params.photoperiod} />
                  <ParamCard icon={<Calendar className="text-emerald-500" />} label="周期时长" value={activeData.params.duration} />
                </div>
              </section>

              {/* Technical Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
                  <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                    <Info size={20} className="mr-2 text-emerald-600" />
                    关键管理要点
                  </h4>
                  <ul className="space-y-3">
                    {activeData.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start text-slate-600 text-sm">
                        <ChevronRight size={16} className="text-emerald-500 mr-2 mt-0.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
                  <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                    <Bug size={20} className="mr-2 text-emerald-600" />
                    饲喂建议
                  </h4>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-slate-700 text-sm italic">
                      {activeData.feeding}
                    </p>
                  </div>
                </section>
              </div>
            </div>

            {/* AI Advisor Panel (Sticky in Desktop) */}
            <div className="lg:col-span-1 h-full">
              <div className="bg-white rounded-3xl shadow-xl border border-slate-200 flex flex-col h-[calc(100vh-140px)] sticky top-0">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white mr-3 shadow-inner">
                      <MessageCircle size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">AI 技术顾问</h4>
                      <p className="text-[10px] text-emerald-600 flex items-center font-bold">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse mr-1"></span>
                        实时响应中
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                        m.role === 'user' 
                          ? 'bg-emerald-600 text-white rounded-tr-none' 
                          : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
                      }`}>
                        {m.content}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 border-t border-slate-100 bg-white rounded-b-3xl">
                  <div className="relative flex items-center">
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="咨询病害防治、饲料配方..."
                      className="w-full bg-slate-100 border-none rounded-2xl py-3 pl-4 pr-12 text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                    />
                    <button 
                      onClick={handleSendMessage}
                      className="absolute right-2 p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const ParamCard: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center text-center hover:bg-white hover:shadow-md transition-all cursor-default">
    <div className="mb-2 p-2 bg-white rounded-full shadow-sm">{icon}</div>
    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">{label}</span>
    <span className="text-sm font-bold text-slate-800">{value}</span>
  </div>
);

export default App;
