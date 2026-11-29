import { XIcon } from 'lucide-react';

interface SpeechBubbleProps {
  children: React.ReactNode;
  tail?: 'left' | 'bottom' | 'none';
  onClose?: () => void;
  className?: string;
}

export function SpeechBubble({ children, tail = 'left', onClose, className = '' }: SpeechBubbleProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`relative rounded-2xl bg-bone px-4 py-3 text-ink shadow-[0_12px_40px_rgba(0,0,0,0.45)] ${className}`}>
      
      <div className="mb-0.5 flex items-center justify-between gap-3">
        <span className="font-marker text-xs text-crier">Gangan</span>
        {onClose &&
        <button
          type="button"
          onClick={onClose}
          aria-label="Hide Gangan's message"
          className="-mr-1 rounded p-0.5 text-stone transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ember">
          
            <XIcon className="h-3.5 w-3.5" />
          </button>
        }
      </div>
      <p className="text-[13.5px] leading-snug">{children}</p>
      {tail === 'left' &&
      <span aria-hidden className="absolute -left-1.5 bottom-4 h-3.5 w-3.5 rotate-45 rounded-[2px] bg-bone" />
      }
      {tail === 'bottom' &&
      <span aria-hidden className="absolute -bottom-1.5 left-10 h-3.5 w-3.5 rotate-45 rounded-[2px] bg-bone" />
      }
    </div>);

}