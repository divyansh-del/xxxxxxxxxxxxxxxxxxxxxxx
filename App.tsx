
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import SettingsModal from './components/SettingsModal';
import { ViewMode, Message, ChatSession, ModelMode } from './types';
import { streamGeminiResponse, generateTitle } from './services/geminiService';
import { SettingsProvider, useSettings } from './services/SettingsContext';

function InnerApp() {
  const { settings } = useSettings();
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Chat);
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);

  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('chatbharat_v5_sessions');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [modelMode, setModelMode] = useState<ModelMode>('Flash');

  useEffect(() => {
    localStorage.setItem('chatbharat_v5_sessions', JSON.stringify(sessions));
  }, [sessions]);

  const handleNewChat = () => {
    setMessages([]);
    setCurrentSessionId(null);
    setViewMode(ViewMode.Chat);
  };

  const handleLoadSession = (id: string) => {
    const s = sessions.find(x => x.id === id);
    if (s) {
      setMessages(s.messages);
      setCurrentSessionId(id);
      setViewMode(ViewMode.Chat);
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content, timestamp: Date.now() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setIsThinking(true);

    const aiMsgId = (Date.now() + 1).toString();
    const aiMsg: Message = { id: aiMsgId, role: 'model', content: '', timestamp: Date.now(), status: 'sending' };
    setMessages(prev => [...prev, aiMsg]);

    try {
      const stream = streamGeminiResponse(newMessages, content, settings, modelMode);
      let fullRes = "";

      for await (const chunk of stream) {
        if (typeof chunk === 'string') {
          fullRes += chunk;
          setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, content: fullRes } : m));
        }
      }

      const finalMsg: Message = { ...aiMsg, content: fullRes, status: 'sent' };
      const updatedMessages = [...newMessages, finalMsg];

      if (!currentSessionId) {
        const title = await generateTitle(content);
        const newSess: ChatSession = { id: Date.now().toString(), title, preview: fullRes.slice(0, 50), updatedAt: Date.now(), messages: updatedMessages };
        setSessions(prev => [newSess, ...prev]);
        setCurrentSessionId(newSess.id);
      } else {
        setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, messages: updatedMessages, updatedAt: Date.now(), preview: fullRes.slice(0, 50) } : s));
      }
    } catch (e) {
      setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, content: "⚠️ System error. Try again." } : m));
    } finally {
      setIsThinking(false);
    }
  };

  const renderContent = () => {
    if (viewMode === ViewMode.Settings) return <SettingsModal onClose={() => setViewMode(ViewMode.Chat)} />;
    return (
      <ChatArea
        messages={messages}
        isThinking={isThinking}
        onSendMessage={handleSendMessage}
        modelMode={modelMode}
        onModelChange={setModelMode}
        onClear={() => setMessages([])}
        settings={settings}
        onMenuClick={() => setSidebarOpen(true)}
      />
    );
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white dark:bg-[#212121] text-gray-900 dark:text-[#ececec] font-sans">
      <Sidebar
        isOpen={sidebarOpen}
        toggle={() => setSidebarOpen(!sidebarOpen)}
        sessions={sessions}
        activeId={currentSessionId}
        onNew={handleNewChat}
        onLoad={handleLoadSession}
        onSetView={setViewMode}
        currentView={viewMode}
      />
      <main className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        {renderContent()}
      </main>
    </div>
  );
}

export default function App() {
  return <SettingsProvider><InnerApp /></SettingsProvider>;
}
