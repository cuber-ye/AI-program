import { useState } from 'react';
import { motion } from 'framer-motion';
import { Character } from '../components/Character';
import { SpeechBubble } from '../components/SpeechBubble';
import { useSpeech } from '../hooks/useSpeech';
import { useAI } from '../hooks/useAI';

interface Stage {
  title: string;
  question: string;
  aiAnswer: string;
  correctAnswer: string;
  revealText: string;
}

const stages: Stage[] = [
  {
    title: '猜猜看！',
    question: '阿福今年几岁啦？',
    aiAnswer: '嗯...让我想想...我觉得我应该是100岁了！嘿嘿~',
    correctAnswer: '其实阿福是一只5岁的小狐狸呀！🦊',
    revealText: '看！阿福瞎猜了一个数字！AI有时会乱说哦~'
  },
  {
    title: '真的吗？',
    question: '苹果为什么会掉到地上？',
    aiAnswer: '因为苹果想和地面拥抱呀！💕',
    correctAnswer: '其实是因为地球有吸引力！这叫"万有引力"~',
    revealText: '哈哈，AI编了一个可爱的答案，但不是真的哦！'
  },
  {
    title: '记住啦！',
    question: '现在你知道AI会犯错了吗？',
    aiAnswer: '我...我有时候是会说错话啦 🥺',
    correctAnswer: '✅ 要用自己的小脑袋想一想！',
    revealText: '重要的事情一定要问爸爸妈妈！AI只是帮个忙~'
  }
];

export function Mistake({ onBack }: { onBack: () => void }) {
  const [stage, setStage] = useState(0);
  const [phase, setPhase] = useState<'question' | 'aiAnswer' | 'reveal'>('question');
  const { speak } = useSpeech();
  const { chat, isLoading } = useAI();

  const current = stages[stage];

  const nextPhase = () => {
    if (phase === 'question') {
      setPhase('aiAnswer');
      // 先说话再显示
      speak(current.aiAnswer);
    } else if (phase === 'aiAnswer') {
      setPhase('reveal');
      speak(current.revealText);
    } else {
      // 下一阶段
      if (stage < stages.length - 1) {
        setStage(s => s + 1);
        setPhase('question');
      } else {
        speak('哇！你都学完啦！真是聪明的小朋友！✨');
      }
    }
  };

  const nextLabel = phase === 'question' ? '听阿福回答 🤖' : phase === 'aiAnswer' ? '看看正确答案 ✅' : (stage < stages.length - 1 ? '下一个 🎯' : '完成啦！');

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-200 to-teal-300 flex flex-col items-center p-4">
      <button onClick={onBack} className="self-start text-xl mb-4 bg-white/70 px-4 py-2 rounded-full">
        ← 回家
      </button>

      <div className="flex items-end gap-4 mb-6">
        <Character mood={phase === 'aiAnswer' ? 'thinking' : phase === 'reveal' ? 'surprised' : 'happy'} />
        <SpeechBubble>
          {phase === 'question' && `今天的问题是...${current.question}`}
          {phase === 'aiAnswer' && current.aiAnswer}
          {phase === 'reveal' && current.revealText}
        </SpeechBubble>
      </div>

      {/* 阶段指示 */}
      <div className="flex gap-2 mb-6">
        {stages.map((_, i) => (
          <div
            key={i}
            className={`w-4 h-4 rounded-full ${i < stage ? 'bg-green-500' : i === stage ? 'bg-yellow-400' : 'bg-gray-300'}`}
          />
        ))}
      </div>

      {/* 内容卡片 */}
      <motion.div
        key={`${stage}-${phase}`}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-6 shadow-xl w-full max-w-md"
      >
        <h3 className="text-xl text-center text-teal-600 mb-4">
          🌟 {current.title}
        </h3>

        {phase === 'question' && (
          <div className="text-center text-2xl text-gray-800 py-8">
            {current.question}
          </div>
        )}

        {phase === 'aiAnswer' && (
          <div className="bg-orange-50 rounded-2xl p-4 text-lg text-gray-700">
            <p className="mb-2">🤖 阿福的回答：</p>
            <p className="text-orange-700">{current.aiAnswer}</p>
            <p className="mt-4 text-sm text-gray-500">（这个回答对吗？点下一个看看~）</p>
          </div>
        )}

        {phase === 'reveal' && (
          <div>
            <div className="bg-green-50 rounded-2xl p-4 mb-4">
              <p className="mb-2">✅ 其实：</p>
              <p className="text-green-700 font-bold">{current.correctAnswer}</p>
            </div>
            <div className="bg-yellow-50 rounded-2xl p-4">
              <p className="text-yellow-800">{current.revealText}</p>
            </div>
          </div>
        )}
      </motion.div>

      {!(stage === stages.length - 1 && phase === 'reveal') && (
        <button
          onClick={nextPhase}
          className="mt-6 bg-teal-500 hover:bg-teal-600 text-white text-xl px-8 py-3 rounded-full shadow-lg"
        >
          {nextLabel}
        </button>
      )}
    </div>
  );
}