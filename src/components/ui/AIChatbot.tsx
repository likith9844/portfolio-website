"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Minimize2 } from 'lucide-react';

type Message = { id: string; text: string; sender: 'user' | 'bot'; isTyping?: boolean };

const initialMessage = "Hi! I'm Likith's AI Assistant. You can ask me about his software development skills, startup & client projects, internship experience, or how to get in touch. How can I help you today?";

// Enhanced Rule-Based AI Engine
function generateResponse(input: string): string {
  const lowerInput = input.toLowerCase();
  
  const match = (pattern: RegExp) => pattern.test(lowerInput);

  if (match(/skill|tech|stack|know|language|framework|tool/)) {
    return "Likith is skilled in Full-Stack, Mobile, and AI engineering. His languages include JavaScript, Python, Dart, SQL, and HTML. He builds with React.js, Next.js, Node.js, Express.js, Flutter, Flask, and Tailwind CSS. For databases and cloud, he works with PostgreSQL, MongoDB, Firebase, SQLite, Docker, AWS, and CI/CD pipelines.";
  }
  if (match(/project|portfolio|work|built|made|app|vipram|real estate|climate|ani|recharge|forenadb/)) {
    return "Likith has engineered 8+ key projects, including live production platforms: 1) 'Vipram Properties' (https://vipramproperties.in/ - real estate discovery, 2D/3D interactive maps, and CRM platform for Udupi & Dakshina Kannada), 2) 'ANI Marketplace App & Website' (https://artistnetworkinternational.com/ - full-scale marketplace ecosystem with Razorpay/Stripe), 3) 'Climate Craft Website' (https://climatecraft.in/ - responsive sustainable business site), 4) 'Telephone Card Recharge App', 5) 'Attendance Management Website', 6) 'Permission Management Portal', 7) 'ForenAdb' (Android forensics tool), and 8) 'Sign Language Translation System' (OpenCV & ML).";
  }
  if (match(/experience|startup|intern|job|work|role|company/)) {
    return "Likith currently works as a Software Developer at an Early-Stage Startup (Jul 2026 – Present), building major client platforms like Vipram Properties (real estate platform), ANI Marketplace, and Climate Craft. Previously, he was a Full Stack Developer & App Developer Intern at Vithsutra Technologies (Dec 2025 – May 2026), where he developed an RFID recharge app and client web systems.";
  }
  if (match(/contact|email|hire|reach|phone|call|location/)) {
    return "You can reach Likith at likith.s.9844@gmail.com, or phone him at +91-9844844956. He is based in Bangalore, India, and is open to software engineering opportunities, product roles, and client contracts. You can also send a direct message through the Contact page form!";
  }
  if (match(/education|cgpa|study|college|degree|university|school/)) {
    return "Likith is pursuing his B.E. in Computer Science & Engineering at Alva's Institute of Engineering and Technology (2023–2027) with an outstanding 8.9/10 CGPA. He completed Class XII at Base PU College (83.33%) and Class X at Aryan Presidency School (85.7%).";
  }
  if (match(/resume|cv|download|pdf/)) {
    return "You can view the interactive resume on the /resume page, print it directly, or download the official PDF from the top action bar on that page.";
  }
  if (match(/ai|prompt|llm|gpt|ml/)) {
    return "Likith leverages AI-assisted development (LLMs & prompt engineering) to accelerate coding, debugging, and system prototyping. He has also developed machine learning projects like a Computer Vision-based Sign Language Translation System.";
  }
  if (match(/^hi$|^hello$|^hey$|^greetings$/)) {
    return "Hello! I'm Likith's portfolio AI assistant. Feel free to ask me anything about his projects, startup experience, tech stack, or how to contact him!";
  }
  if (match(/who are you|what are you|bot/)) {
    return "I am Likith's personal AI assistant built into his portfolio. I can answer questions regarding his development background, projects, technical skills, and availability.";
  }
  
  return "Thanks for asking! I'm trained on Likith's portfolio. You can ask me about his 'projects' (like ANI Marketplace or Climate Craft), his 'startup & internship experience', his 'technical skills', or his 'education'.";
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: initialMessage, sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    
    // Add typing indicator
    const typingId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: typingId, text: '', sender: 'bot', isTyping: true }]);

    // Simulate AI response delay
    setTimeout(() => {
      const responseText = generateResponse(userMsg.text);
      setMessages(prev => 
        prev.map(msg => msg.id === typingId ? { ...msg, text: responseText, isTyping: false } : msg)
      );
    }, 900);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[340px] h-[480px] bg-surface border border-border-color rounded-2xl shadow-2xl flex flex-col overflow-hidden glass"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border-color bg-surface-hover/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm">Portfolio AI Bot</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                    <span className="text-[10px] text-muted font-mono">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-muted hover:text-foreground hover:bg-surface rounded-lg transition-colors"
                aria-label="Close chat"
              >
                <Minimize2 size={16} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                    msg.sender === 'user' 
                      ? 'bg-primary text-background rounded-br-sm' 
                      : 'bg-surface-hover border border-border-color text-foreground rounded-bl-sm'
                  }`}>
                    {msg.isTyping ? (
                      <div className="flex gap-1 items-center h-5">
                        <span className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    ) : (
                      <p className="leading-relaxed">{msg.text}</p>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-3 border-t border-border-color bg-surface-hover/30">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2"
              >
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about my skills, projects..."
                  className="flex-1 bg-surface border border-border-color rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-colors placeholder:text-muted/50"
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="w-10 h-10 rounded-xl bg-primary text-background flex items-center justify-center shrink-0 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
                  aria-label="Send message"
                >
                  <Send size={16} className="ml-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(224,122,95,0.3)] transition-all duration-300 hover:scale-105 ${
          isOpen ? 'bg-surface-hover border border-border-color text-muted' : 'bg-primary text-background'
        }`}
        aria-label="Toggle AI assistant"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

    </div>
  );
}
