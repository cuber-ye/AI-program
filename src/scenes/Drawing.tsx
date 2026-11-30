import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Character } from '../components/Character';
import { SpeechBubble } from '../components/SpeechBubble';
import { VoiceButton } from '../components/VoiceButton';
import { useSpeech } from '../hooks/useSpeech';

const getImageUrl = (prompt: string) =>
  `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt + ', cartoon style, for kids, colorful, cute, simple background')}?width=512&height=512&seed=${Math.floor(Math.random() * 10000)}`;

const quickExamples = ['粉色小兔子戴蓝帽子', '绿色恐龙在吃树叶', '橘色小猫在云朵上睡觉', '彩虹色的小鸟'];

export function Drawing({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState(0);
  const [animalDesc, setAnimalDesc] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const { isListening, isSpeaking, startListening, speak } = useSpeech();

  const dialogues = [
    { text: '嘿嘿！我想有个小动物朋友~', pause: 800 },
    { text: '你能告诉我它长什么样子吗？比如颜色~', pause: 2500 },
    { text: '哇，让我画出来看看！', pause: 2500 },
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

  const generate = async (desc: string) => {
    setAnimalDesc(desc);
    speak(`好的！是${desc}对吗？让我画出来！`);
    setIsGenerating(true);

    // 等语音说完再生成，体验更好
    await new Promise(r => setTimeout(r, 2500));
    setImageUrl(getImageUrl(desc));
    setIsGenerating(false);
    speak('当当当当！画好啦！✨');
  };

  const handleVoiceInput = async () => {
    try {
      const text = await startListening();
      await generate(text);
    } catch {
      speak('嗯？阿福没听清，可以再说一遍吗？');
    }
  };

  const reset = () => {
    setImageUrl('');
    setAnimalDesc('');
    setStep(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 to-green-200 flex flex-col items-center p-4">
      <button onClick={onBack} className="self-start text-xl mb-4 bg-white/70 px-4 py-2 rounded-full">
        ← 回家
      </button>

      <div className="flex items-end gap-4 mb-6">
        <Character mood={isGenerating ? 'thinking' : imageUrl ? 'surprised' : 'happy'} />
        <AnimatePresence>
          {step > 0 && step <= dialogues.length && (
            <SpeechBubble key={step}>{dialogues[step - 1].text}</SpeechBubble>
          )}
        </AnimatePresence>
      </div>

      {/* 图片展示 */}
      {imageUrl ? (
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          className="bg-white rounded-3xl p-4 shadow-2xl"
        >
          <img src={imageUrl} alt="AI画的" className="w-64 h-64 object-cover rounded-2xl" />
          <p className="text-center mt-3 text-lg">✨ 这就是 {animalDesc}！</p>
          <div className="flex gap-2 mt-3 justify-center">
            <button onClick={reset} className="bg-orange-400 text-white px-6 py-2 rounded-full shadow">
              再画一个 🎨
            </button>
          </div>
        </motion.div>
      ) : isGenerating ? (
        <div className="bg-white/80 rounded-3xl p-8 text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="text-6xl inline-block"
          >
            🎨
          </motion.div>
          <p className="mt-4 text-lg">阿福正在画画中...</p>
        </div>
      ) : step >= dialogues.length ? (
        <div className="bg-white/70 rounded-3xl p-6 text-center w-full max-w-md">
          <p className="text-xl mb-4">🎤 告诉阿福你想画什么动物！</p>

          <div className="flex flex-wrap gap-2 justify-center mb-4">
            {quickExamples.map(ex => (
              <button
                key={ex}
                onClick={() => generate(ex)}
                className="bg-orange-300 hover:bg-orange-400 text-white px-3 py-2 rounded-full text-sm shadow"
              >
                {ex}
              </button>
            ))}
          </div>

          <VoiceButton onClick={handleVoiceInput} isListening={isListening} />
        </div>
      ) : (
        <div className="h-40" />
      )}

      {/* 学习小贴士 */}
      {step >= dialogues.length && !imageUrl && (
        <p className="mt-6 text-sm text-gray-600 bg-white/50 px-4 py-2 rounded-full">
          💡 描述越具体，画出来越好哦！试试说颜色~
        </p>
      )}
    </div>
  );
}