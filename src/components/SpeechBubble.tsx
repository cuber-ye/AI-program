import { motion } from 'framer-motion';

export function SpeechBubble({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="relative bg-white rounded-3xl px-6 py-4 shadow-xl max-w-xs"
    >
      <div className="absolute left-0 bottom-6 -translate-x-2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-white" />
      <p className="text-lg text-gray-800">{children}</p>
    </motion.div>
  );
}