import { motion } from "framer-motion";

export function SuggestionChips({ questions, onSelect }: { questions: string[], onSelect: (q: string) => void }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide px-4 w-full">
      {questions.map((q, i) => (
        <motion.button
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * i }}
          onClick={() => onSelect(q)}
          className="whitespace-nowrap px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition text-white/80"
        >
          {q}
        </motion.button>
      ))}
    </div>
  );
}
