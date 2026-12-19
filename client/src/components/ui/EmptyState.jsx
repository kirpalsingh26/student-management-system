import { motion } from 'framer-motion';
import { Inbox } from 'lucide-react';
import Button from './Button';
import { easeOut, springSoft } from '../../utils/motion';

export default function EmptyState({
  title = 'Nothing here yet',
  description = 'Get started by creating your first item.',
  actionLabel,
  onAction,
  icon: Icon = Inbox,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: easeOut }}
      className="flex flex-col items-center justify-center text-center py-16 px-6"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={springSoft}
        className="h-14 w-14 rounded-[16px] bg-surface-muted border border-border flex items-center justify-center mb-4 shadow-(--shadow-sm)"
      >
        <Icon className="h-6 w-6 text-text-muted" />
      </motion.div>
      <h3 className="text-lg font-semibold text-text">{title}</h3>
      <p className="mt-1.5 text-sm text-text-secondary max-w-sm">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button className="mt-6" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}
