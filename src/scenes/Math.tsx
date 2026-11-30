import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Character } from '../components/Character';
import { SpeechBubble } from '../components/SpeechBubble';
import { VoiceButton } from '../components/VoiceButton';
import { useSpeech } from '../hooks/useSpeech';
import { useAI } from '../hooks/useAI';

interface Problem {
  a: number;
  b: number;
  op: '+' | '-';
  answer: number;
}

function generateProblem(): Problem {
  const op = Math.random() > 0.5 ? '+' : '-';
  let a = Math.floor(Math.random() * 20) + 1;
  let b = Math.floor(Math.random() * 20) + 1;
  if (op === '-' && b > a) [a, b] = [b, a];
  return { a, b, op, answer: op === '+' ? a + b : a - b };
}

export function Math({ onBack }: { onBack: () => void }) {
  const [problem, setProblem] = useState<Problem>(() => generateProblem());
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<null | 'correct' | 'wrong'>(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const { isListening, isSpeaking, startListening, speak } = useSpeech();
  const { chat } = useAI();

  useEffect(() => {
    speak(`好呀！让我算一下... ${problem.a} ${problem.op} ${problem.b} = ？`);
  }, [problem.a, problem.b, problem.op, speak]);

  const checkAnswer = async (ans: number) => {
    const correct = ans === problem.answer;
    setFeedback(correct ? 'correct' : 'wrong');
    setTotal(t => t + 1);
    if (correct) {
      setScore(s => s + 1);
      speak('答对啦！你真棒！🎉✨');
    } else {
      speak(`哎呀，不对呢...正确答案是${problem.answer}，再来一次！`);
      await new Promise(r => setTimeout(r, 2000));
      setFeedback(null);
      setUserAnswer('');
      return;
    }
    await new Promise(r => setTimeout(r, 1500));
    next();
  };

  const next = () => {
    setProblem(generateProblem());
    setUserAnswer('');
    setFeedback(null);
  };

  const handleVoiceInput = async () => {
    try {
      const text = await startListening();
      // 提取数字
      const num = parseInt(text.replace(/[^0-9]/g, ''));
      if (isNaN(num)) {
        speak('嗯？没听清数字呢，可以再说一遍吗？');
        return;
      }
      setUserAnswer(String(num));
      speak(`你说的是${num}，让我看看对不对~`);
      setTimeout(() => checkAnswer(num), 1500);
    } catch {
      speak('没听清呢，再试一次吧！');
    }
  };

  const useCalculator = async () => {
    speak(`阿福帮你算一下哦~`);
    const reply = await chat(`${problem.a} ${problem.op} ${problem.b} 等于多少？只告诉我数字答案`);
    const num = parseInt(reply.replace(/[^0-9]/g, ''));
    if (!isNaN(num)) {
      speak(`答案是${num}哦！`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-200 to-cyan-300 flex flex-col items-center p-4">
      <button onClick={onBack} className="self-start text-xl mb-4 bg-white/70 px-4 py-2 rounded-full">
        ← 回家
      </button>

      {/* 分数 */}
      <div className="bg-white rounded-full px-6 py-2 shadow-lg mb-4">
        ⭐ 得分：{score} / {total}
      </div>

      <div className="flex items-end gap-4 mb-6">
        <Character mood={feedback === 'correct' ? 'happy' : feedback === 'wrong' ? 'thinking' : 'happy'} />
        <AnimatePresence>
          <SpeechBubble key={problem.a}>
            {feedback === 'correct' ? '答对啦！' : feedback === 'wrong' ? '再想想哦~' : `来算一算：${problem.a} ${problem.op} ${problem.b} = ?`}
          </SpeechBubble>
        </AnimatePresence>
      </div>

      {/* 题目卡片 */}
      <motion.div
        key={`${problem.a}-${problem.b}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 shadow-2xl text-center mb-4"
      >
        <div className="text-6xl mb-6">🔢</div>
        <div className="text-5xl font-bold text-gray-800">
          {problem.a} {problem.op} {problem.b} = ?
        </div>

        {feedback && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`mt-6 text-3xl ${feedback === 'correct' ? 'text-green-500' : 'text-red-400'}`}
          >
            {feedback === 'correct' ? '🎉 正确！' : `正确答案是 ${problem.answer}`}
          </motion.div>
        )}
      </motion.div>

      {/* 输入区域 */}
      {!feedback && (
        <div className="bg-white/70 rounded-3xl p-4 text-center w-full max-w-md">
          <input
            type="number"
            value={userAnswer}
            onChange={e => setUserAnswer(e.target.value)}
            className="text-4xl text-center w-32 py-2 border-b-4 border-blue-400 bg-transparent outline-none"
            placeholder="?"
            onKeyDown={e => { if (e.key === 'Enter' && userAnswer) checkAnswer(parseInt(userAnswer)); }}
          />

          <div className="flex gap-2 justify-center mt-4 flex-wrap">
            {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map(n => (
              <button
                key={n}
                onClick={() => setUserAnswer(a => a + n)}
                className="w-10 h-10 bg-blue-200 rounded-full text-lg font-bold hover:bg-blue-300"
              >
                {n}
              </button>
            ))}
            <button
              onClick={() => setUserAnswer(a => a.slice(0, -1))}
              className="w-10 h-10 bg-red-200 rounded-full text-lg hover:bg-red-300"
            >
              ⌫
            </button>
          </div>

          <div className="flex gap-3 justify-center mt-4">
            <button
              onClick={() => userAnswer && checkAnswer(parseInt(userAnswer))}
              className="bg-green-500 text-white px-6 py-2 rounded-full shadow disabled:opacity-50"
              disabled={!userAnswer}
            >
              ✅ 提交
            </button>
            <VoiceButton onClick={handleVoiceInput} isListening={isListening} size="sm" />
          </div>

          <button
            onClick={useCalculator}
            className="mt-3 text-sm text-blue-600 underline"
          >
            🤖 让阿福帮我算？
          </button>
        </div>
      )}
    </div>
  );
}