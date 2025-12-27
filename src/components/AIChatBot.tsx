import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Loader2, Bot, User, Sparkles, Zap, RotateCcw, Minimize2, Maximize2, Volume2, VolumeX } from "lucide-react";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-chat`;

const WELCOME_MESSAGE = "Hello and welcome to TNCS Computer Education! I'm your AI assistant, and I'm thrilled to help you explore our world-class courses. Whether you're interested in computer applications, programming, web development, or digital marketing, I'm here to guide you every step of the way. How can I assist you today?";

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasPlayedWelcome, setHasPlayedWelcome] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: WELCOME_MESSAGE,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const speechSynthRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Premium voice function using Web Speech API
  const speakMessage = useCallback((text: string) => {
    if (!voiceEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthRef.current = utterance;

    // Get available voices and select best quality
    const voices = window.speechSynthesis.getVoices();
    
    // Prefer premium voices (Google, Microsoft voices are higher quality)
    const premiumVoice = voices.find(v => 
      v.name.includes('Google') && v.lang.startsWith('en')
    ) || voices.find(v => 
      v.name.includes('Microsoft') && v.lang.startsWith('en') && v.name.includes('Natural')
    ) || voices.find(v => 
      v.lang.startsWith('en') && v.name.includes('Female')
    ) || voices.find(v => 
      v.lang.startsWith('en-')
    ) || voices[0];

    if (premiumVoice) {
      utterance.voice = premiumVoice;
    }

    // Natural speech settings
    utterance.rate = 0.95; // Slightly slower for clarity
    utterance.pitch = 1.05; // Slightly higher for friendliness
    utterance.volume = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [voiceEnabled]);

  // Stop speaking
  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  // Play welcome message when chat opens
  useEffect(() => {
    if (isOpen && !hasPlayedWelcome && voiceEnabled) {
      // Small delay for better UX
      const timer = setTimeout(() => {
        speakMessage(WELCOME_MESSAGE);
        setHasPlayedWelcome(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isOpen, hasPlayedWelcome, voiceEnabled, speakMessage]);

  // Load voices (needed for some browsers)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }, []);

  // Stop speech when chat closes
  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
    }
  }, [isOpen, stopSpeaking]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const resetChat = () => {
    stopSpeaking();
    setHasPlayedWelcome(false);
    setMessages([
      {
        role: "assistant",
        content: WELCOME_MESSAGE,
        timestamp: new Date(),
      },
    ]);
  };

  const sendMessage = async () => {
    const trimmedInput = inputValue.trim();
    if (!trimmedInput || isLoading) return;

    const userMessage: Message = { role: "user", content: trimmedInput, timestamp: new Date() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);

    let assistantContent = "";

    try {
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to get response");
      }

      if (!response.body) {
        throw new Error("No response body");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "", timestamp: new Date() }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, newlineIndex);
          buffer = buffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              assistantContent += content;
              setMessages((prev) => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = {
                  role: "assistant",
                  content: assistantContent,
                  timestamp: new Date(),
                };
                return newMessages;
              });
            }
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }

      if (buffer.trim()) {
        for (let raw of buffer.split("\n")) {
          if (!raw) continue;
          if (raw.endsWith("\r")) raw = raw.slice(0, -1);
          if (raw.startsWith(":") || raw.trim() === "") continue;
          if (!raw.startsWith("data: ")) continue;
          const jsonStr = raw.slice(6).trim();
          if (jsonStr === "[DONE]") continue;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              assistantContent += content;
              setMessages((prev) => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = {
                  role: "assistant",
                  content: assistantContent,
                  timestamp: new Date(),
                };
                return newMessages;
              });
            }
          } catch {
            /* ignore */
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to send message");
      setMessages((prev) => prev.filter((m) => m.content !== ""));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickQuestions = [
    { icon: "📚", text: "What courses do you offer?", color: "from-emerald-500/20 to-teal-500/20" },
    { icon: "💰", text: "What is the fee for DCA?", color: "from-amber-500/20 to-orange-500/20" },
    { icon: "📝", text: "How to apply for admission?", color: "from-blue-500/20 to-indigo-500/20" },
    { icon: "💼", text: "Do you provide placement?", color: "from-purple-500/20 to-pink-500/20" },
  ];

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <>
      {/* Premium Backdrop with blur */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-lg z-[80] transition-all duration-500"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Enterprise Chat Window */}
      <div
        className={`fixed z-[85] transition-all duration-500 ease-out ${
          isExpanded 
            ? "bottom-4 left-4 right-4 top-20 md:left-1/4 md:right-1/4" 
            : "bottom-24 left-6 w-[400px] max-w-[calc(100vw-48px)]"
        } ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-8 scale-95 pointer-events-none"
        }`}
      >
        {/* Glass container - Light/Dark mode optimized */}
        <div className="relative h-full rounded-3xl overflow-hidden flex flex-col bg-gradient-to-b from-white via-slate-50 to-slate-100 dark:from-slate-900/95 dark:via-slate-900/98 dark:to-black/95 border border-slate-200 dark:border-white/10 shadow-[0_20px_70px_-15px] shadow-primary/20 dark:shadow-primary/30">
          {/* Animated gradient border effect */}
          <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-br from-primary/30 via-transparent to-secondary/30 dark:from-primary/50 dark:via-transparent dark:to-secondary/50 opacity-60 dark:opacity-50 pointer-events-none" />
          
          {/* Ambient glow effects */}
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-primary/10 dark:bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-secondary/10 dark:bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

          {/* Header */}
          <div className="relative px-5 py-4 flex items-center justify-between flex-shrink-0 border-b border-slate-200/80 dark:border-white/5 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 dark:from-transparent dark:to-transparent">
            <div className="flex items-center gap-4">
              {/* Animated Avatar */}
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-secondary flex items-center justify-center shadow-lg shadow-primary/30">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                {/* Pulse ring */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-secondary animate-ping opacity-20" />
                {/* Status indicator */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900 shadow-lg shadow-emerald-500/50" />
              </div>
              
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white text-base tracking-tight flex items-center gap-2">
                  TNCS AI Assistant
                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-gradient-to-r from-primary/20 to-secondary/20 text-primary rounded-full border border-primary/30">
                    PRO
                  </span>
                </h4>
                <p className="text-xs text-slate-500 dark:text-white/50 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  Online • Ready to assist
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setVoiceEnabled(!voiceEnabled);
                  if (isSpeaking) stopSpeaking();
                }}
                className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-all duration-200 group"
                title={voiceEnabled ? "Mute voice" : "Enable voice"}
              >
                {voiceEnabled ? (
                  <Volume2 className={`w-4 h-4 transition-colors ${isSpeaking ? 'text-primary animate-pulse' : 'text-slate-400 dark:text-white/40 group-hover:text-slate-700 dark:group-hover:text-white'}`} />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400 dark:text-white/40 group-hover:text-slate-700 dark:group-hover:text-white transition-colors" />
                )}
              </button>
              <button
                onClick={resetChat}
                className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-all duration-200 group"
                title="Reset conversation"
              >
                <RotateCcw className="w-4 h-4 text-slate-400 dark:text-white/40 group-hover:text-slate-700 dark:group-hover:text-white group-hover:rotate-180 transition-all duration-500" />
              </button>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-all duration-200 group hidden md:flex"
                title={isExpanded ? "Minimize" : "Maximize"}
              >
                {isExpanded ? (
                  <Minimize2 className="w-4 h-4 text-slate-400 dark:text-white/40 group-hover:text-slate-700 dark:group-hover:text-white transition-colors" />
                ) : (
                  <Maximize2 className="w-4 h-4 text-slate-400 dark:text-white/40 group-hover:text-slate-700 dark:group-hover:text-white transition-colors" />
                )}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-all duration-200 group"
              >
                <X className="w-5 h-5 text-slate-400 dark:text-white/40 group-hover:text-slate-700 dark:group-hover:text-white transition-colors" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className={`flex-1 overflow-y-auto p-5 space-y-5 ${isExpanded ? "min-h-0" : "min-h-[340px]"} scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-white/10 scrollbar-track-transparent`}>
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 animate-fade-in ${message.role === "user" ? "flex-row-reverse" : ""}`}
                style={{ animationDelay: `${index * 30}ms` }}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                    message.role === "user"
                      ? "bg-gradient-to-br from-primary to-primary/80 shadow-primary/20"
                      : "bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 shadow-slate-300/50 dark:shadow-black/20"
                  }`}
                >
                  {message.role === "user" ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-primary" />
                  )}
                </div>

                {/* Message Bubble */}
                <div className={`flex flex-col gap-1.5 max-w-[80%] ${message.role === "user" ? "items-end" : "items-start"}`}>
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.role === "user"
                        ? "bg-gradient-to-br from-primary to-primary/90 text-white rounded-tr-md shadow-lg shadow-primary/20"
                        : "bg-white dark:bg-white/5 backdrop-blur-sm text-slate-700 dark:text-white/90 rounded-tl-md border border-slate-200 dark:border-white/5 shadow-sm"
                    }`}
                  >
                    {message.role === "assistant" ? (
                      <div className="text-sm leading-relaxed prose prose-slate dark:prose-invert prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-li:my-0.5 prose-headings:my-2 prose-headings:text-slate-800 dark:prose-headings:text-white prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-code:bg-slate-100 dark:prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-primary prose-code:before:content-none prose-code:after:content-none prose-pre:bg-slate-100 dark:prose-pre:bg-black/30 prose-pre:border prose-pre:border-slate-200 dark:prose-pre:border-white/10 prose-pre:rounded-xl prose-strong:text-slate-800 dark:prose-strong:text-white prose-strong:font-semibold">
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 dark:text-white/30 px-1 font-medium">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isLoading && messages[messages.length - 1]?.content === "" && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center flex-shrink-0 shadow-lg shadow-slate-300/50 dark:shadow-black/20">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-white dark:bg-white/5 backdrop-blur-sm rounded-2xl rounded-tl-md px-4 py-3 border border-slate-200 dark:border-white/5 shadow-sm">
                  <div className="flex gap-1.5 items-center">
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-primary/70 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length <= 2 && (
            <div className="px-5 py-4 flex-shrink-0 border-t border-slate-200/80 dark:border-white/5 bg-slate-50/50 dark:bg-transparent">
              <p className="text-xs font-medium text-slate-500 dark:text-white/40 mb-3 flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-primary" />
                Quick questions
              </p>
              <div className="grid grid-cols-2 gap-2">
                {quickQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setInputValue(q.text);
                      inputRef.current?.focus();
                    }}
                    className={`text-xs px-3 py-3 rounded-xl bg-white dark:bg-gradient-to-br ${q.color} text-slate-600 dark:text-white/80 border border-slate-200 dark:border-white/5 hover:border-primary/30 hover:bg-primary/5 dark:hover:bg-white/5 transition-all duration-300 text-left flex items-center gap-2.5 group shadow-sm hover:shadow-md`}
                  >
                    <span className="text-base group-hover:scale-125 transition-transform duration-300">{q.icon}</span>
                    <span className="line-clamp-1 font-medium">{q.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 border-t border-slate-200/80 dark:border-white/5 flex-shrink-0 bg-slate-50/80 dark:bg-black/20">
            <div className="flex gap-3 items-center">
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..."
                  disabled={isLoading}
                  className="w-full px-5 py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/30 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all duration-300 text-sm disabled:opacity-50 shadow-sm"
                />
              </div>
              <button
                onClick={sendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="relative p-3.5 rounded-2xl bg-gradient-to-r from-primary to-primary/90 text-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed group overflow-hidden shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-105 active:scale-95"
              >
                {/* Button glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin relative z-10" />
                ) : (
                  <Send className="w-5 h-5 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                )}
              </button>
            </div>
            <p className="text-[10px] text-slate-400 dark:text-white/20 text-center mt-3 font-medium tracking-wide">
              Powered by TNCS AI • Your learning companion
            </p>
          </div>
        </div>
      </div>

      {/* Premium Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 left-6 z-[85] w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 group ${
          isOpen ? "scale-90" : "hover:scale-110"
        }`}
        aria-label="Open AI Chat"
      >
        {/* Outer glow ring */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-primary/80 to-secondary opacity-100 blur-md group-hover:blur-lg transition-all duration-300" />
        
        {/* Button background */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-primary/90 to-secondary shadow-2xl shadow-primary/40" />
        
        {/* Glass overlay */}
        <div className="absolute inset-0.5 rounded-full bg-gradient-to-br from-white/20 to-transparent opacity-50" />
        
        {/* Icon */}
        <div className={`relative z-10 transition-all duration-500 ${isOpen ? "rotate-180" : ""}`}>
          {isOpen ? (
            <X className="w-7 h-7 text-white drop-shadow-lg" />
          ) : (
            <MessageCircle className="w-7 h-7 text-white drop-shadow-lg" />
          )}
        </div>
      </button>

      {/* Animated Rings */}
      {!isOpen && (
        <>
          <div className="fixed bottom-6 left-6 z-[84] w-16 h-16 rounded-full border-2 border-primary/50 animate-ping pointer-events-none" />
          <div className="fixed bottom-6 left-6 z-[83] w-16 h-16 rounded-full border border-primary/20 animate-pulse pointer-events-none" style={{ animationDuration: "2s" }} />
        </>
      )}

      {/* AI Badge */}
      {!isOpen && (
        <div className="fixed bottom-[78px] left-[58px] z-[86] pointer-events-none">
          <div className="relative">
            <div className="absolute inset-0 bg-secondary rounded-full blur-md opacity-50" />
            <div className="relative bg-gradient-to-r from-secondary to-secondary/90 text-white text-[9px] font-bold px-2.5 py-1 rounded-full shadow-lg shadow-secondary/30 border border-white/20">
              AI
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatBot;
