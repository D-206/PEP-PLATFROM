'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context';
import { MessageSquare, Send, User, Check, MessageSquareOff } from 'lucide-react';

export function MessagingInbox() {
  const { currentUser, messages, sendMessage } = useApp();
  const [text, setText] = useState('');

  const targetRecipient =
    currentUser.role === 'PARENT'
      ? { id: 'usr-teacher-1', name: 'Prof. Rajesh Sharma (Class Teacher)', role: 'TEACHER' }
      : { id: 'usr-parent-1', name: 'Sarah Jenkins (Parent of Alex Jenkins)', role: 'PARENT' };

  const activeThread = messages.filter(
    (m) =>
      (m.senderId === currentUser.id && m.receiverId === targetRecipient.id) ||
      (m.senderId === targetRecipient.id && m.receiverId === currentUser.id)
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    sendMessage({
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      receiverId: targetRecipient.id,
      receiverName: targetRecipient.name,
      text: text.trim(),
    });

    setText('');
  };

  return (
    <div className="glass-panel p-5 flex flex-col h-[580px]">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">
            {targetRecipient.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-sm text-white">{targetRecipient.name}</h3>
            <p className="text-xs text-slate-400 font-mono">
              Role: {targetRecipient.role} • Direct Messaging Thread
            </p>
          </div>
        </div>
        <span className="flex items-center space-x-1.5 text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Connected</span>
        </span>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto space-y-3.5 pr-2">
        {activeThread.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-slate-400 shadow-inner">
              <MessageSquareOff className="w-7 h-7 text-slate-400" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-slate-200">No Messages in Thread Yet</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">
                Send a direct message below to start coordinating with {targetRecipient.name}.
              </p>
            </div>
          </div>
        ) : (
          activeThread.map((msg) => {
            const isMe = msg.senderId === currentUser.id;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[75%] p-3.5 rounded-2xl text-xs ${
                    isMe
                      ? 'bg-blue-600 text-white rounded-br-none shadow-lg'
                      : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}
                >
                  <div className="font-semibold text-[11px] mb-1 opacity-90">{msg.senderName}</div>
                  <p className="leading-relaxed">{msg.text}</p>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 font-mono">{msg.timestamp}</span>
              </div>
            );
          })
        )}
      </div>

      {/* Input Composer */}
      <form onSubmit={handleSend} className="mt-4 pt-3 border-t border-slate-800 flex items-center space-x-2">
        <label htmlFor="message-text-input" className="sr-only">Type message</label>
        <input
          id="message-text-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Type message to ${targetRecipient.name}...`}
          className="glass-input flex-1 text-xs"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center space-x-1.5 transition-all shadow-md"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Send</span>
        </button>
      </form>
    </div>
  );
}
