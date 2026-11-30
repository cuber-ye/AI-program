import { motion } from 'framer-motion';
import { Character } from '../components/Character';
import type { SceneName } from '../App';

interface Props {
  onSelect: (scene: SceneName) => void;
}

interface Card {
  id: SceneName;
  emoji: string;
  title: string;
  desc: string;
  color: string;
}

const cards: Card[] = [
  { id: 'greeting', emoji: '👋', title: '和阿福打招呼', desc: '学会和AI说你好', color: 'from-pink-300 to-pink-400' },
  { id: 'drawing', emoji: '🎨', title: '帮阿福画动物', desc: '描述清楚才能画得好', color: 'from-yellow-300 to-orange-400' },
  { id: 'story', emoji: '📖', title: '睡前故事时间', desc: '让AI讲你想听的故事', color: 'from-purple-300 to-indigo-400' },
  { id: 'mistake', emoji: '🤔', title: 'AI也会错哦', desc: 'AI不是什么都对的', color: 'from-green-300 to-teal-400' },
  { id: 'math', emoji: '🔢', title: '数学小帮手', desc: '用AI解决算数问题', color: 'from-blue-300 to-cyan-400' },
];

export function Home({ onSelect }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 via-pink-100 to-yellow-100 p-4">
      {/* 标题 + 阿福 */}
      <div className="text-center pt-6 pb-8">
        <div className="flex justify-center mb-4">
          <Character size={100} />
        </div>
        <h1 className="text-4xl font-bold text-orange-600 drop-shadow-md">
          阿福的 AI 乐园 🦊✨
        </h1>
        <p className="text-lg text-gray-600 mt-2">
          选择一个好玩的事情，和阿福一起学AI吧！
        </p>
      </div>

      {/* 场景卡片 */}
      <div className="max-w-md mx-auto grid gap-4">
        {cards.map((card, i) => (
          <motion.button
            key={card.id}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(card.id)}
            className={`bg-gradient-to-r ${card.color} rounded-3xl p-5 shadow-lg text-left`}
          >
            <div className="flex items-center gap-4">
              <span className="text-5xl">{card.emoji}</span>
              <div>
                <h2 className="text-xl font-bold text-white drop-shadow">{card.title}</h2>
                <p className="text-white/90 text-sm">{card.desc}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* 底部提示 */}
      <p className="text-center text-gray-500 text-sm mt-8 pb-4">
        💡 建议在 Chrome 或 Edge 浏览器使用，可以说话哦！
      </p>
    </div>
  );
}