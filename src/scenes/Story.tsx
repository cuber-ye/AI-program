import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Character } from '../components/Character';
import { SpeechBubble } from '../components/SpeechBubble';
import { VoiceButton } from '../components/VoiceButton';
import { useSpeech } from '../hooks/useSpeech';
import { useAI } from '../hooks/useAI';

const themes = ['恐龙冒险', '太空旅行', '海底世界', '森林派对'];

export function Story({ onBack }: { onBack: () => void }) {
  const [currentStory, setCurrentStory] = useState('');
  const [theme, setTheme] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [step, setStep] = useState(0);
  const { isListening, isSpeaking, startListening, speak, stopSpeaking } = useSpeech();
  const { chat } = useAI();
  const storyRef = useRef<HTMLDivElement>(null);

  const dialogues = [
    { text: '故事时间到啦~ 🌈', pause: 500 },
    { text: '你想听什么主题的故事呀？', pause: 1500 },
  ];

  useEffect(() => {
    if (step < dialogues.length) {
      const t = setTimeout(() => {
        speak(dialogues[step].text);
        setStep(s => s + 1);
      }, dialogues[step].pause);
      return () => clearTimeout(t);
    }
  }, [step, speak]);

  const generateStory = async (topic: string) => {
    setTheme(topic);
    setIsGenerating(true);
    speak(`好的！让我想想一个关于${topic}的故事~`);

    const prompt = `请给5-8岁小朋友讲一个关于"${topic}"的短故事。要求：
1. 200字以内
2. 有开头、中间、结尾
3. 语言简单有趣
4. 结局美好
5. 分段落，每段前面加 🦊`;

    const story = await chat(prompt);
    setCurrentStory(story);
    setIsGenerating(false);

    // 滚动到底部
    setTimeout(() => storyRef.current?.scrollTo({ top: 9999, behavior: 'smooth' }), 100);

    // 自动朗读故事
    await new Promise(r => setTimeout(r, 1500));
    speak(story);
  };

  const handleVoiceInput = async () => {
    try {
      const text = await startListening();
      await generateStory(text);
    } catch {
      speak('没听清呢，再试一次吧！');
    }
  };

  const reset = () => {
    stopSpeaking();
    setCurrentStory('');
    setTheme('');
    setStep(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 to-indigo-300 flex flex-col items-center p-4">
      <button onClick={onBack} className="self-start text-xl mb-4 bg-white/70 px-4 py-2 rounded-full">
        ← 回家
      </button>

      <div className="flex items-end gap-4 mb-4">
        <Character mood={isSpeaking ? 'sleepy' : 'happy'} />
        <AnimatePresence>
          {step > 0 && step <= dialogues.length && !currentStory && (
            <SpeechBubble key={step}>{dialogues[step - 1].text}</SpeechBubble>
          )}
        </AnimatePresence>
      </div>

      {/* 故事内容 */}
      {currentStory ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 shadow-2xl w-full max-w-md flex-1 overflow-hidden flex flex-col"
        >
          <h3 className="text-xl text-center text-purple-600 mb-4">📖 {theme}的故事</h3>
          <div ref={storyRef} className="flex-1 overflow-y-auto text-gray-800 leading-relaxed whitespace-pre-wrap">
            {currentStory}
          </div>

          <div className="flex gap-2 mt-4 justify-center">
            <button onClick={() => speak(currentStory)} className="bg-purple-400 text-white px-4 py-2 rounded-full shadow">
              🔊 再听一遍
            </button>
            <button onClick={reset} className="bg-orange-400 text-white px-4 py-2 rounded-full shadow">
              换一个 ✨
            </button>
          </div>
        </motion.div>
      ) : isGenerating ? (
        <div className="bg-white/80 rounded-3xl p-8 text-center">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-6xl"
          >
            📖
          </motion.div>
          <p className="mt-4 text-lg">阿福正在编故事中...</p>
        </div>
      ) : step >= dialogues.length ? (
        <div className="bg-white/70 rounded-3xl p-6 text-center w-full max-w-md">
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            {themes.map(t => (
              <button
                key={t}
                onClick={() => generateStory(t)}
                className="bg-purple-400 hover:bg-purple-500 text-white px-4 py-2 rounded-full shadow"
              >
                {t}
              </button>
            ))}
          </div>
          <VoiceButton onClick={handleVoiceInput} isListening={isListening} size="md" />
        </div>
      ) : null}
    </div>
  );
}