import { motion } from 'framer-motion';

interface Props {
  onClick: () => void;
  isListening: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function VoiceButton({ onClick, isListening, size = 'lg' }: Props) {
  const sizeClasses = {
    sm: 'w-14 h-14 text-2xl',
    md: 'w-16 h-16 text-3xl',
    lg: 'w-20 h-20 text-4xl'
  };

  return (
    <div className="flex flex-col items-center gap-2 mt-4">
      <motion.button
        onClick={onClick}
        whileTap={{ scale: 0.9 }}
        animate={isListening ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.8, repeat: isListening ? Infinity : 0 }}
        className={`${sizeClasses[size]} rounded-full shadow-lg transition-colors text-white flex items-center justify-center select-none ${
          isListening ? 'bg-red-400' : 'bg-orange-400 hover:bg-orange-500 active:bg-orange-600'
        }`}
      >
        {isListening ? '🔴' : '🎙️'}
      </motion.button>
      <span className="text-sm text-gray-600">
        {isListening ? '正在听...请说话！' : '点我说话'}
      </span>
    </div>
  );
}