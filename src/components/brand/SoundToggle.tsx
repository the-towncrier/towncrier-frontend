import { VolumeXIcon } from 'lucide-react';
import { TowncrierMark } from './TowncrierLogo';
import { useSound } from '../../contexts/SoundContext';

export function SoundToggle({ className = '' }: {className?: string;}) {
  const { enabled, toggle } = useSound();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Turn sound off' : 'Turn sound on'}
      className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-2 pr-3 sm:py-2 sm:pl-2.5 sm:pr-4 text-xs sm:text-sm font-semibold shadow-[0_12px_30px_rgba(0,0,0,0.25)] transition-[background-color,color,transform] duration-150 ease-out active:scale-95 ${
      enabled ? 'bg-canvas text-ink' : 'bg-ink text-canvas ring-1 ring-white/20'} ${
      className}`}>
      
      <span className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full ${enabled ? 'bg-crier text-white' : 'bg-white/10'}`}>
        {enabled ? <TowncrierMark className="h-4 w-4 sm:h-5 sm:w-5" live /> : <VolumeXIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
      </span>
      <span>{enabled ? 'Sound on' : 'Sound off'}</span>
    </button>);

}