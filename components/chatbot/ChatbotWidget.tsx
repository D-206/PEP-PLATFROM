'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context';
import { MessageSquare, X, Send, Bot, Sparkles, User, HelpCircle } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  quickActions?: { label: string; action: string }[];
}

export function ChatbotWidget() {
  const { currentUser, getAIInsightsForStudent, students } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');

  // Target child for Parent
  const child = students.find((s) => s.id === currentUser.childId) || students[0];
  const insight = getAIInsightsForStudent(child.id);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'bot-1',
      sender: 'bot',
      text: `Hello! I am your PEP Rule-Based AI Assistant. How can I help you regarding ${child.name}'s academic progress today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      quickActions: [
        { label: '📊 Attendance Status', action: 'attendance' },
        { label: '⚠️ Flagged Weak Subjects', action: 'weak_subjects' },
        { label: '📅 Next Exam Date', action: 'exams' },
        { label: '☎️ Contact Class Teacher', action: 'contact' },
      ],
    },
  ]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Rule-Based Bot Intent Evaluation
    setTimeout(() => {
      let botResponse = '';
      const q = query.toLowerCase();

      if (q.includes('attendance') || q.includes('absent') || q.includes('present')) {
        botResponse = `📌 **Attendance Summary for ${child.name}**:\n- Overall Attendance Rate: **${insight.attendancePercentage}%**\n${
          insight.attendanceAlert
            ? `⚠️ **Rule Alert**: Attendance is below the mandatory 75% threshold! ${insight.attendanceAlertReason}`
            : `✅ Attendance is in good standing.`
        }`;
      } else if (q.includes('weak') || q.includes('subject') || q.includes('marks') || q.includes('score') || q.includes('fail')) {
        if (insight.weakSubjects.length > 0) {
          const list = insight.weakSubjects
            .map((w) => `• **${w.subjectName}**: ${w.currentScore}% (${w.riskReason})`)
            .join('\n');
          botResponse = `⚠️ **Flagged Weak Subjects for ${child.name}**:\n${list}\n\n💡 **Recommended Action**: ${insight.recommendations[0]?.title || 'Practice diagnostic worksheets.'}`;
        } else {
          botResponse = `🎉 Great news! ${child.name} currently has no critical weak subjects. Overall Average: ${insight.overallAverage}%.`;
        }
      } else if (q.includes('exam') || q.includes('test') || q.includes('date') || q.includes('schedule')) {
        botResponse = `📅 **Upcoming Exams Schedule**:\n• **Quarterly Eval**: Aug 2026 (Completed)\n• **Final Term Exams**: Nov 15, 2026\n• **Math Remedial Test**: Aug 25, 2026`;
      } else if (q.includes('teacher') || q.includes('contact') || q.includes('phone') || q.includes('email') || q.includes('call')) {
        botResponse = `☎️ **Class Teacher Contact Info**:\n• Teacher: **Prof. Rajesh Sharma** (Grade 10-A Lead)\n• Email: \`teacher@pep.edu\`\n• Direct Messaging: Available in the **Teacher Direct Chat** tab on your sidebar!`;
      } else if (q.includes('help') || q.includes('resource') || q.includes('homework')) {
        botResponse = `📚 **Homework & Study Material**:\nYou can download the **Algebra & Calculus Remedial Practice Set** from your "Assignments & Downloads" menu.`;
      } else {
        botResponse = `I evaluated your query "${query}".\nHere are quick lookups you can perform:\n1. Check ${child.name}'s attendance rate\n2. View weak subject flags\n3. Get teacher contact info\n4. Access practice worksheets`;
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quickActions: [
          { label: '📊 Attendance', action: 'attendance' },
          { label: '⚠️ Weak Subjects', action: 'weak_subjects' },
        ],
      };

      setMessages((prev) => [...prev, botMsg]);
    }, 400);
  };

  const handleQuickAction = (action: string) => {
    if (action === 'attendance') handleSend("What is my child's attendance percentage?");
    else if (action === 'weak_subjects') handleSend("Which subjects are flagged as weak?");
    else if (action === 'exams') handleSend('When is the next exam?');
    else if (action === 'contact') handleSend('How can I contact the teacher?');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Assistant"
          className="flex items-center space-x-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium text-xs shadow-2xl hover:scale-105 transition-all duration-300 shadow-blue-500/30"
        >
          <Bot className="w-5 h-5 animate-bounce" />
          <span>Ask AI Assistant</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
        </button>
      )}

      {isOpen && (
        <div className="w-80 sm:w-96 glass-panel flex flex-col h-[520px] shadow-2xl border-slate-700/80 animate-in fade-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="p-3.5 bg-slate-900/90 border-b border-slate-800 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-semibold text-xs text-white">PEP AI Rule Assistant</h3>
                <p className="text-[10px] text-slate-400 font-mono">Student Lookup: {child.name}</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close AI Assistant"
              className="text-slate-400 hover:text-slate-200 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
                </div>
                <span className="text-[9px] text-slate-400 mt-1 font-mono">{m.timestamp}</span>

                {/* Quick actions buttons if bot */}
                {m.quickActions && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {m.quickActions.map((qa, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleQuickAction(qa.action)}
                        className="text-[10px] bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 px-2 py-1 rounded-lg transition-all"
                      >
                        {qa.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-slate-900/90 border-t border-slate-800 rounded-b-2xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center space-x-2"
            >
              <label htmlFor="chatbot-input-field" className="sr-only">Ask AI Assistant</label>
              <input
                id="chatbot-input-field"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about marks, attendance, weak subjects..."
                className="glass-input flex-1 text-xs py-2"
              />
              <button
                type="submit"
                aria-label="Send message to AI Assistant"
                className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
