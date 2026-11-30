import { motion } from 'framer-motion';

interface Props {
  mood?: 'happy' | 'thinking' | 'surprised' | 'sleepy';
  size?: number;
}

export function Character({ mood = 'happy', size = 120 }: Props) {
  return (
    <motion.div
      animate={{
        y: [0, -8, 0],
        rotate: mood === 'surprised' ? [-3, 3, -3] : [0, 2, -2]
      }}
      transition={{
        duration: mood === 'thinking' ? 2 : 1.5,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
      style={{ width: size, height: size }}
      className="drop-shadow-xl"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* 身体 */}
        <ellipse cx="50" cy="65" rx="28" ry="25" fill="#FF8C42" />
        {/* 白色肚皮 */}
        <ellipse cx="50" cy="70" rx="18" ry="15" fill="#FFF5EB" />
        {/* 左耳 */}
        <polygon points="28,45 22,20 40,38" fill="#FF8C42" />
        <polygon points="28,42 26,28 36,38" fill="#FFB37D" />
        {/* 右耳 */}
        <polygon points="72,45 78,20 60,38" fill="#FF8C42" />
        <polygon points="72,42 74,28 64,38" fill="#FFB37D" />
        {/* 脸 */}
        <ellipse cx="50" cy="50" rx="25" ry="22" fill="#FFA366" />
        {/* 眼睛 */}
        {mood === 'thinking' ? (
          <>
            <path d="M38,48 Q42,46 46,48" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M54,48 Q58,46 62,48" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        ) : mood === 'sleepy' ? (
          <>
            <path d="M38,50 Q42,52 46,50" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M54,50 Q58,52 62,50" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="42" cy="48" r="3" fill="#333" />
            <circle cx="58" cy="48" r="3" fill="#333" />
            <circle cx="43" cy="47" r="1" fill="white" />
            <circle cx="59" cy="47" r="1" fill="white" />
          </>
        )}
        {/* 鼻子 */}
        <ellipse cx="50" cy="56" rx="2.5" ry="2" fill="#333" />
        {/* 嘴巴 */}
        {mood === 'happy' && (
          <path d="M45,60 Q50,64 55,60" stroke="#333" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        )}
        {mood === 'surprised' && (
          <ellipse cx="50" cy="61" rx="3" ry="4" fill="#333" />
        )}
        {mood === 'thinking' && (
          <path d="M45,61 Q50,59 55,61" stroke="#333" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        )}
        {/* 腮红 */}
        <circle cx="35" cy="56" r="4" fill="#FFB3B3" opacity="0.6" />
        <circle cx="65" cy="56" r="4" fill="#FFB3B3" opacity="0.6" />
      </svg>
    </motion.div>
  );
}