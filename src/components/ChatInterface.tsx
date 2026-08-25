import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ArrowLeft, ArrowRightLeft, Zap, X, Trash2 } from "lucide-react";
import { type Creator } from "../lib/dataStore";

type Message = { id: string; role: 'user' | 'assistant'; content: string };

export default function ChatInterface({ 
  creator, 
  onBack,
  onSwitchCreator
}: { 
  creator: Creator, 
  onBack: () => void,
  onSwitchCreator: () => void
}) {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: `Hey! 👋 I'm ${creator.name}. Ask me anything!` }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  // Trigger Modal State
  const [showModal, setShowModal] = useState(false);
  const [triggerWord, setTriggerWord] = useState("");
  const [triggerSentence, setTriggerSentence] = useState("");
  const [replyMessage, setReplyMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [localTriggers, setLocalTriggers] = useState(creator.triggers || []);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    const newUserMsg: Message = { id: Date.now().toString(), role: 'user', content: userText };
    
    setMessages(prev => [...prev, newUserMsg]);
    setInput("");
    setIsLoading(true);

    // Simulate network/typing delay
    setTimeout(() => {
      let replyContent = "I'm not sure how to respond to that.";
      const lowerInput = userText.toLowerCase();

      if (localTriggers && localTriggers.length > 0) {
        for (const t of localTriggers) {
          const tWord = t.triggerWord?.toLowerCase();
          const tSentence = t.triggerSentence?.toLowerCase();
          
          if ((tWord && lowerInput.includes(tWord)) || (tSentence && lowerInput === tSentence)) {
            replyContent = t.replyMessage;
            break;
          }
        }
      }

      const newAssistantMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: replyContent };
      setMessages(prev => [...prev, newAssistantMsg]);
      setIsLoading(false);
    }, 1000);
  };

  const handleSaveTrigger = async () => {
    if (!replyMessage || (!triggerWord && !triggerSentence)) return;
    
    setIsSaving(true);
    const newTrigger = {
      id: Date.now().toString(),
      triggerWord,
      triggerSentence,
      replyMessage
    };

    const updatedCreator = {
      ...creator,
      triggers: [...(creator.triggers || []), newTrigger]
    };

    try {
      await fetch('/api/creators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedCreator)
      });
      
      // Mutate local prop so it works immediately without refresh
      if (!creator.triggers) creator.triggers = [];
      creator.triggers.push(newTrigger);
      setLocalTriggers(updatedCreator.triggers);
      
      setTriggerWord("");
      setTriggerSentence("");
      setReplyMessage("");
    } catch (error) {
      console.error("Failed to save trigger", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteTrigger = async (id: string) => {
    setIsSaving(true);
    const updatedCreator = {
      ...creator,
      triggers: (creator.triggers || []).filter(t => t.id !== id)
    };

    try {
      await fetch('/api/creators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedCreator)
      });
      
      creator.triggers = updatedCreator.triggers;
      setLocalTriggers(updatedCreator.triggers);
    } catch (error) {
      console.error("Failed to delete trigger", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 bg-[#0a0a0a] flex flex-col z-50"
    >
      {/* Background glow */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none transition-colors duration-1000"
        style={{ background: `radial-gradient(circle at top, ${creator.accentColor}, transparent 50%)` }}
      />

      {/* Header */}
      <div className="relative flex items-center justify-between p-4 border-b border-white/10 bg-black/50 backdrop-blur-xl z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 transition text-white">
            <ArrowLeft size={20} />
          </button>
          <div 
            className="w-10 h-10 rounded-full bg-cover bg-center bg-white border border-white/20"
            style={{ backgroundImage: `url(${creator.avatar})` }}
          />
          <div>
            <h3 className="font-semibold text-white leading-tight flex items-center gap-2">
              {creator.name}
            </h3>
            <p className="text-xs text-white/50">Creator Persona</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowModal(true)} className="p-2 rounded-full hover:bg-white/10 transition text-white" title="Add Trigger">
            <Zap size={20} />
          </button>
          <button onClick={onSwitchCreator} className="p-2 rounded-full hover:bg-white/10 transition text-white" title="Switch Creator">
            <ArrowRightLeft size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-6 relative scrollbar-hide z-0">
        {messages.map((msg) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div 
                className="w-8 h-8 rounded-full bg-cover bg-center bg-white mr-2 flex-shrink-0 mt-auto border border-white/20"
                style={{ backgroundImage: `url(${creator.avatar})` }}
              />
            )}
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
              msg.role === 'user' 
                ? 'bg-white text-black rounded-br-sm' 
                : 'bg-[#1a1a1a] text-white border border-white/5 rounded-bl-sm'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div 
                className="w-8 h-8 rounded-full bg-cover bg-center bg-white mr-2 flex-shrink-0 mt-auto border border-white/20"
                style={{ backgroundImage: `url(${creator.avatar})` }}
            />
            <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl rounded-bl-sm px-4 py-4 flex gap-1 items-center">
              <motion.div className="w-1.5 h-1.5 bg-white/50 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
              <motion.div className="w-1.5 h-1.5 bg-white/50 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
              <motion.div className="w-1.5 h-1.5 bg-white/50 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="relative p-4 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a] to-transparent z-10">
        <div className="flex gap-2 items-end max-w-3xl mx-auto">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 min-h-[52px] bg-[#1a1a1a] text-white rounded-3xl px-6 py-4 outline-none border border-white/10 focus:border-white/20 transition placeholder:text-white/30"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className="w-[52px] h-[52px] flex items-center justify-center rounded-full bg-white text-black disabled:opacity-50 transition active:scale-95"
          >
            <Send size={20} />
          </button>
        </div>
      </form>

      {/* Trigger Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#111] border border-white/10 p-6 rounded-2xl w-full max-w-md"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-white">Add Trigger</h3>
                <button onClick={() => setShowModal(false)} className="text-white/50 hover:text-white transition">
                  <X size={24} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1">Trigger Word</label>
                  <input 
                    type="text" 
                    value={triggerWord}
                    onChange={(e) => setTriggerWord(e.target.value)}
                    placeholder="e.g. hello"
                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-white/30"
                  />
                  <p className="text-xs text-white/40 mt-1">Triggers if the message contains this word.</p>
                </div>
                
                <div className="flex items-center gap-4 text-white/30 text-sm">
                  <div className="flex-1 h-px bg-white/10"></div>
                  OR
                  <div className="flex-1 h-px bg-white/10"></div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1">Trigger Sentence</label>
                  <input 
                    type="text" 
                    value={triggerSentence}
                    onChange={(e) => setTriggerSentence(e.target.value)}
                    placeholder="e.g. how are you doing today"
                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-white/30"
                  />
                  <p className="text-xs text-white/40 mt-1">Triggers if the message exactly matches this sentence.</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1">Reply Message *</label>
                  <textarea 
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    placeholder="The message the creator should reply with..."
                    rows={3}
                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-white/30 resize-none"
                    required
                  />
                </div>

                <button 
                  onClick={handleSaveTrigger}
                  disabled={isSaving || !replyMessage || (!triggerWord && !triggerSentence)}
                  className="w-full bg-white text-black font-medium py-3 rounded-xl hover:bg-white/90 transition disabled:opacity-50 mt-4"
                >
                  {isSaving ? "Saving..." : "Save Trigger"}
                </button>

                {localTriggers.length > 0 && (
                  <div className="mt-6 border-t border-white/10 pt-6">
                    <h4 className="text-sm font-medium text-white/70 mb-3">Existing Triggers ({localTriggers.length})</h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto pr-2 scrollbar-hide">
                      {localTriggers.map(t => (
                        <div key={t.id} className="bg-white/5 border border-white/10 rounded-lg p-3 flex justify-between items-center group">
                          <div className="min-w-0 pr-4">
                            <p className="text-xs text-white/50 mb-1">{t.triggerWord ? `Word: ${t.triggerWord}` : `Sentence: ${t.triggerSentence}`}</p>
                            <p className="text-sm text-white truncate">{t.replyMessage}</p>
                          </div>
                          <button 
                            onClick={() => handleDeleteTrigger(t.id)} 
                            disabled={isSaving}
                            className="text-white/30 hover:text-red-400 transition opacity-0 group-hover:opacity-100 flex-shrink-0"
                            title="Delete Trigger"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
