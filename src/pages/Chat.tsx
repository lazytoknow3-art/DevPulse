import React, { useState, useRef, useEffect } from 'react';
import { 
  Hash, 
  Send, 
  Plus, 
  Users, 
  Search, 
  MoreVertical, 
  Paperclip, 
  Smile,
  Shield,
  Circle,
  MessageSquare,
  Globe,
  User as UserIcon,
  ChevronLeft
} from 'lucide-react';
import { cn } from '../lib/utils';
import { mockUsers } from '../services/mockData';
import { useAuth } from '../context/AuthContext';
import { ChatMessage, Channel, User } from '../types';

const mockChannels: Channel[] = [
  { id: '1', name: 'general', type: 'PUBLIC', lastMessage: 'Latest deployment looks good.' },
  { id: '2', name: 'incidents-prod', type: 'PUBLIC', lastMessage: 'Reviewing INC-001 right now.' },
  { id: '3', name: 'deployment-log', type: 'PUBLIC', lastMessage: 'v2.4.1 Success' },
  { id: '4', name: 'security-alerts', type: 'PRIVATE', lastMessage: 'Monthly audit starting soon.' },
];

const mockMessages: ChatMessage[] = [
  { id: '1', senderId: '2', text: 'Hey team, has anyone reviewed the latency in EU-West-1?', timestamp: '2024-05-12T10:05:00Z' },
  { id: '2', senderId: '1', text: 'I am on it. Checking the cloudwatch logs now.', timestamp: '2024-05-12T10:07:00Z' },
  { id: '3', senderId: '4', text: 'It seems to be related to the CDN cache purge we did earlier.', timestamp: '2024-05-12T10:10:00Z' },
  { id: '4', senderId: '2', text: 'Makes sense. Should we roll back?', timestamp: '2024-05-12T10:12:00Z' },
];

type ChatMode = 'TEAM' | 'PUBLIC' | 'DIRECT';

export default function Chat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const [activeChannel, setActiveChannel] = useState<Channel | User>(mockChannels[0]);
  const [chatMode, setChatMode] = useState<ChatMode>('TEAM');
  const [showSidebar, setShowSidebar] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      senderId: user.id,
      text: newMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const isChannel = (item: Channel | User): item is Channel => {
    return (item as Channel).name !== undefined && (item as Channel).type !== undefined;
  };

  return (
    <div className="h-[calc(100vh-140px)] flex bg-[#0A0A0B] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl relative">
      {/* Channels Sidebar */}
      <div className={cn(
        "absolute lg:relative inset-y-0 left-0 w-64 border-r border-zinc-800 flex flex-col bg-zinc-900/30 z-20 transition-transform duration-300 lg:translate-x-0 bg-[#0A0A0B]",
        !showSidebar && "-translate-x-full"
      )}>
        <div className="p-4 border-b border-zinc-800">
          <div className="flex bg-zinc-900/50 p-1 rounded-lg">
            <button 
              onClick={() => setChatMode('TEAM')}
              className={cn("flex-1 p-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all", chatMode === 'TEAM' ? "bg-zinc-800 text-blue-500 shadow-sm" : "text-zinc-500")}
            >
              <Users className="w-3 h-3 mx-auto mb-1" />
              Team
            </button>
            <button 
              onClick={() => setChatMode('PUBLIC')}
              className={cn("flex-1 p-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all", chatMode === 'PUBLIC' ? "bg-zinc-800 text-emerald-500 shadow-sm" : "text-zinc-500")}
            >
              <Globe className="w-3 h-3 mx-auto mb-1" />
              Public
            </button>
            <button 
              onClick={() => setChatMode('DIRECT')}
              className={cn("flex-1 p-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all", chatMode === 'DIRECT' ? "bg-zinc-800 text-amber-500 shadow-sm" : "text-zinc-500")}
            >
              <MessageSquare className="w-3 h-3 mx-auto mb-1" />
              Direct
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
          {chatMode === 'TEAM' && mockChannels.filter(c => c.type === 'PRIVATE').map((channel) => (
            <button
              key={channel.id}
              onClick={() => { setActiveChannel(channel); if (window.innerWidth < 1024) setShowSidebar(false); }}
              className={cn(
                "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all group",
                !isChannel(activeChannel) ? "" : activeChannel.id === channel.id 
                  ? "bg-blue-600/10 text-blue-500" 
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
              )}
            >
              <Hash className="w-4 h-4 text-zinc-600" />
              {channel.name}
            </button>
          ))}

          {chatMode === 'PUBLIC' && mockChannels.filter(c => c.type === 'PUBLIC').map((channel) => (
            <button
              key={channel.id}
              onClick={() => { setActiveChannel(channel); if (window.innerWidth < 1024) setShowSidebar(false); }}
              className={cn(
                "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all group",
                !isChannel(activeChannel) ? "" : activeChannel.id === channel.id 
                  ? "bg-emerald-600/10 text-emerald-500" 
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
              )}
            >
              <Hash className="w-4 h-4 text-zinc-600" />
              {channel.name}
            </button>
          ))}

          {chatMode === 'DIRECT' && mockUsers.map((u) => (
            <button
              key={u.id}
              onClick={() => { setActiveChannel(u); if (window.innerWidth < 1024) setShowSidebar(false); }}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all group",
                isChannel(activeChannel) ? "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50" : activeChannel.id === u.id 
                  ? "bg-amber-600/10 text-amber-500" 
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
              )}
            >
              <div className="flex items-center gap-2">
                <img src={u.avatar} className="w-5 h-5 rounded-full" alt="" />
                <span>{u.name}</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#070708]/50">
        <div className="h-16 border-b border-zinc-800 px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setShowSidebar(true)} className="lg:hidden p-2 -ml-2 text-zinc-500">
              <ChevronLeft className="w-5 h-5" />
            </button>
            {isChannel(activeChannel) ? (
              <Hash className="w-5 h-5 text-zinc-500" />
            ) : (
              <img src={(activeChannel as User).avatar} className="w-5 h-5 rounded-full" alt="" />
            )}
            <div>
              <h3 className="font-bold text-white text-sm">
                {isChannel(activeChannel) ? `#${activeChannel.name}` : (activeChannel as User).name}
              </h3>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                {isChannel(activeChannel) ? `${activeChannel.type} CHANNEL` : 'Direct Message'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-zinc-500 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg, i) => {
            const sender = mockUsers.find(u => u.id === msg.senderId) || user;
            const isMe = msg.senderId === user?.id;

            return (
              <div key={msg.id} className={cn("flex gap-3 md:gap-4 group", isMe && "flex-row-reverse")}>
                <img src={sender?.avatar} className="w-8 h-8 md:w-10 md:h-10 rounded-xl flex-shrink-0" alt="" />
                <div className={cn("max-w-[85%] md:max-w-[70%] space-y-1", isMe && "text-right")}>
                  <div className={cn("flex items-center gap-2", isMe && "flex-row-reverse")}>
                    <span className="text-[11px] font-bold text-white">{sender?.name}</span>
                    <span className="text-[9px] text-zinc-600 font-medium">10:45 AM</span>
                  </div>
                  <div className={cn(
                    "p-3 rounded-2xl text-sm font-medium leading-relaxed shadow-sm",
                    isMe 
                      ? "bg-blue-600 text-white rounded-tr-none" 
                      : "bg-zinc-900 text-zinc-200 rounded-tl-none border border-zinc-800/50"
                  )}>
                    {msg.text}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 md:p-6 pt-0">
          <form onSubmit={handleSendMessage} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-2 flex items-end gap-2 focus-within:border-zinc-700 transition-all shadow-xl">
            <button type="button" className="p-2 text-zinc-500 hover:text-white rounded-lg transition-colors hidden sm:block">
              <Paperclip className="w-5 h-5" />
            </button>
            <textarea
              rows={1}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage(e);
                }
              }}
              placeholder={`Message...`}
              className="flex-1 bg-transparent border-none outline-none py-3 px-2 text-sm text-zinc-200 placeholder:text-zinc-600 resize-none max-h-32"
            />
            <button 
              type="submit"
              disabled={!newMessage.trim()}
              className={cn(
                "p-2 rounded-xl transition-all",
                newMessage.trim() 
                  ? "bg-blue-600 text-white hover:bg-blue-700" 
                  : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
              )}
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
