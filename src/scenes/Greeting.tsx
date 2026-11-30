import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Character } from '../components/Character';
import { SpeechBubble } from '../components/SpeechBubble';
import { VoiceButton } from '../components/VoiceButton';
import { useSpeech } from '../hooks/useSpeech';
import { useAI } from '../hooks/useAI';

export function Greeting({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<string[]>([]);
  const { isListening, isSpeaking, startListening, speak } = useSpeech();
  const { chat, isLoading } = useAI();

  const introText = '嘿嘿，新朋友你好呀！我是阿福 🦊 你可以跟我说说话哦~';

  useEffect(() => {
    const t = setTimeout(() => {
      setMessages([introText]);
      speak(introText);
    }, 500);
    return () => clearTimeout(t);
  }, [speak]);

  const handleVoiceInput = async () => {
    try {
      const text = await startListening();
      speak('嗯，让我想想...');

      const reply = await chat(text, [
        { role: 'assistant', content: introText },
        { role: 'user', content: text }
      ]);

      setMessages(prev => [...prev, `小朋友: ${text}`, `阿福: ${reply}`]);
      speak(reply);
    } catch {
      speak('没听清呢，我们再试一次吧！');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-200 to-pink-300 flex flex-col items-center p-4">
      <button onClick={onBack} className="self-start text-xl mb-4 bg-white/70 px-4 py-2 rounded-full">
        ← 回家
      </button>

      <div className="flex items-end gap-4 mb-6">
        <Character mood={isSpeaking ? 'happy' : isLoading ? 'thinking' : 'happy'} />
        <AnimatePresence>
          {messages.length > 0 && (
            <SpeechBubble key={messages[messages.length - 1]}>
              {messages[messages.length - 1]}
            </SpeechBubble>
          )}
        </AnimatePresence>
      </div>

      {/* 对话历史 */}
      <div className="w-full max-w-md flex-1 overflow-y-auto bg-white/60 rounded-3xl p-4 mb-4 min-h-[200px] max-h-[400px]">
        {messages.map((msg, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-2 p-2 rounded-xl ${
              msg.startsWith('小朋友') ? 'bg-blue-100 ml-8' : 'bg-orange-100 mr-8'
            }`}
          >
            {msg}
          </motion.p>
        ))}
      </div>

      <VoiceButton onClick={handleVoiceInput} isListening={isListening} />

      <div className="mt-4 flex gap-2 flex-wrap justify-center">
        {['你好阿福', '你在做什么', '给我讲个笑话'].map(q => (
          <button
            key={q}
            onClick={() => { speak(q); setTimeout(() => { const el = new CustomEvent('quick', { detail: q }); window.dispatchEvent(el); }, 100); }}
            className="bg-white/80 px-3 py-1 rounded-full text-sm shadow"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}