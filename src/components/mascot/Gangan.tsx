import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type GanganMood = 'happy' | 'curious' | 'surprised' | 'sleepy' | 'excited' | 'listening';

interface GanganProps {
  mood?: GanganMood;
  size?: number;
  talking?: boolean;
  trackCursor?: boolean;
  onTap?: () => void;
  className?: string;
  label?: string;
}

const C = {
  wood: '#b8742f',
  woodDark: '#7d4619',
  woodLight: '#d9a15c',
  leather: '#c9331f',
  leatherDark: '#8e2012',
  cream: '#f0e3c4',
  creamDark: '#cdb88f',
  ink: '#1c130c',
  blush: '#e56a4f',
  stick: '#5a3413'
};

const CORD_XS = [48, 62, 76, 124, 138, 152];

export function Gangan({
  mood = 'happy',
  size = 160,
  talking = false,
  trackCursor = true,
  onTap,
  className = '',
  label = 'Gangan, the talking drum'
}: GanganProps) {
  const ref = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [beats, setBeats] = useState<number[]>([]);

  useEffect(() => {
    if (!trackCursor || mood === 'sleepy') {
      setLook({ x: 0, y: 0 });
      return;
    }
    const handle = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.5);
      const dist = Math.max(Math.hypot(dx, dy), 1);
      const m = Math.min(dist / 140, 1) * 3.4;
      setLook({ x: dx / dist * m, y: dy / dist * m });
    };
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, [trackCursor, mood]);

  useEffect(() => {
    if (mood === 'sleepy') return;
    let outer: number;
    let inner: number;
    const loop = () => {
      outer = window.setTimeout(() => {
        setBlink(true);
        inner = window.setTimeout(() => setBlink(false), 120);
        loop();
      }, 2600 + Math.random() * 2600);
    };
    loop();
    return () => {
      clearTimeout(outer);
      clearTimeout(inner);
    };
  }, [mood]);

  useEffect(() => {
    if (!talking) {
      setMouthOpen(false);
      return;
    }
    const id = window.setInterval(() => setMouthOpen((o) => !o), 150);
    return () => clearInterval(id);
  }, [talking]);

  const handleTap = () => {
    const id = Date.now();
    setTapCount((c) => c + 1);
    setBeats((b) => [...b, id]);
    window.setTimeout(() => setBeats((b) => b.filter((x) => x !== id)), 520);
    onTap?.();
  };

  const armsUp = mood === 'excited';
  const eyeR = mood === 'surprised' ? 10 : 8.5;

  const svg =
  <svg
    ref={ref}
    viewBox="0 0 200 220"
    width={size}
    height={size * 1.1}
    className="overflow-visible"
    role={onTap ? undefined : 'img'}
    aria-label={onTap ? undefined : label}
    aria-hidden={onTap ? true : undefined}>
    
      <ellipse cx="100" cy="212" rx="48" ry="6" fill="#000" style={{ opacity: 0.35 }} />
      <motion.g
      animate={reduce ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
      
        <motion.g
        key={tapCount}
        initial={{ scaleY: 1, scaleX: 1 }}
        animate={tapCount > 0 && !reduce ? { scaleY: [1, 0.9, 1.05, 1], scaleX: [1, 1.07, 0.98, 1] } : undefined}
        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        style={{ originX: 0.5, originY: 1 }}>
        
          {/* feet */}
          <ellipse cx="82" cy="202" rx="12" ry="6" fill={C.woodDark} />
          <ellipse cx="118" cy="202" rx="12" ry="6" fill={C.woodDark} />

          {/* body */}
          <path
          d="M40 42 C40 82 66 96 66 115 C66 134 40 148 40 188 L160 188 C160 148 134 134 134 115 C134 96 160 82 160 42 Z"
          fill={C.wood} />
        
          <path d="M52 52 C52 86 74 98 74 115 C74 132 52 144 52 180" stroke={C.woodLight} strokeWidth="5" fill="none" opacity="0.7" strokeLinecap="round" />
          <path d="M150 52 C150 86 128 98 128 115 C128 132 150 144 150 180" stroke={C.woodDark} strokeWidth="6" fill="none" opacity="0.55" strokeLinecap="round" />

          {/* tension cords */}
          {CORD_XS.map((x) =>
        <path
          key={x}
          d={`M${x} 48 Q${100 + (x - 100) * 0.52} 115 ${x} 182`}
          stroke={C.cream}
          strokeWidth="1.6"
          fill="none"
          opacity="0.75" />

        )}

          {/* bottom head */}
          <ellipse cx="100" cy="188" rx="60" ry="13" fill={C.leather} />
          <ellipse cx="100" cy="186" rx="60" ry="10" fill="none" stroke={C.leatherDark} strokeWidth="2" />

          {/* top drumhead */}
          <ellipse cx="100" cy="42" rx="60" ry="14" fill={C.cream} stroke={C.leather} strokeWidth="5" />
          <ellipse cx="100" cy="42" rx="46" ry="9" fill="none" stroke={C.creamDark} strokeWidth="1.5" />
          {beats.map((id) =>
        <motion.ellipse
          key={id}
          cx="100"
          cy="42"
          rx="60"
          ry="14"
          fill="none"
          stroke={C.cream}
          strokeWidth="2"
          initial={{ scale: 1, opacity: 0.9 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          style={{ originX: 0.5, originY: 0.5 }} />

        )}

          {/* face plate */}
          <ellipse cx="100" cy="116" rx="30" ry="26" fill={C.woodLight} />
          <circle cx="80" cy="126" r="4.5" fill={C.blush} opacity="0.55" />
          <circle cx="120" cy="126" r="4.5" fill={C.blush} opacity="0.55" />

          {/* eyes */}
          {mood === 'sleepy' ?
        <>
              <path d="M82 111 Q89 116 96 111" stroke={C.ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
              <path d="M104 111 Q111 116 118 111" stroke={C.ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
            </> :

        <motion.g
          animate={{ scaleY: blink ? 0.1 : 1 }}
          transition={{ duration: 0.07 }}
          style={{ originX: 0.5, originY: 0.5 }}>
          
              <circle cx="89" cy="110" r={eyeR} fill="#fffaf0" />
              <circle cx="111" cy="110" r={eyeR} fill="#fffaf0" />
              <circle cx={89 + look.x} cy={110 + look.y} r="4.2" fill={C.ink} />
              <circle cx={111 + look.x} cy={110 + look.y} r="4.2" fill={C.ink} />
              <circle cx={90.4 + look.x} cy={108.6 + look.y} r="1.4" fill="#fff" />
              <circle cx={112.4 + look.x} cy={108.6 + look.y} r="1.4" fill="#fff" />
            </motion.g>
        }

          {/* brows */}
          <Brows mood={mood} />

          {/* mouth */}
          <Mouth mood={mood} open={mouthOpen} />

          {/* left arm */}
          <path
          d={armsUp ? 'M68 116 Q52 104 46 88' : 'M68 122 Q53 128 47 142'}
          stroke={C.wood}
          strokeWidth="7"
          fill="none"
          strokeLinecap="round" />
        
          <circle cx={armsUp ? 45 : 46} cy={armsUp ? 86 : 144} r="5.5" fill={C.woodLight} />

          {/* right arm + hooked stick */}
          <path
          d={armsUp ? 'M132 116 Q148 104 154 88' : 'M132 122 Q148 118 156 106'}
          stroke={C.wood}
          strokeWidth="7"
          fill="none"
          strokeLinecap="round" />
        
          <path
          d={armsUp ? 'M155 86 Q172 60 162 42 Q157 34 148 38' : 'M157 104 Q176 78 166 58 Q161 50 152 54'}
          stroke={C.stick}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round" />
        
          <circle cx={armsUp ? 155 : 157} cy={armsUp ? 86 : 104} r="5.5" fill={C.woodLight} />
        </motion.g>

        {mood === 'sleepy' && !reduce &&
      <motion.text
        x="140"
        y="30"
        fill={C.cream}
        fontSize="18"
        fontFamily="Permanent Marker, cursive"
        animate={{ y: [30, 18, 30], opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
        
            z
          </motion.text>
      }
      </motion.g>
    </svg>;


  if (onTap) {
    return (
      <motion.button
        type="button"
        onClick={handleTap}
        whileHover={reduce ? undefined : { rotate: -4 }}
        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
        aria-label={`${label}. Tap to drum.`}
        className={`inline-block cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-ink ${className}`}>
        
        {svg}
      </motion.button>);

  }

  return <div className={className}>{svg}</div>;
}

function Brows({ mood }: {mood: GanganMood;}) {
  const paths: Record<GanganMood, [string, string]> = {
    happy: ['M81 96 Q88 93 95 96', 'M105 96 Q112 93 119 96'],
    excited: ['M81 93 Q88 89 95 93', 'M105 93 Q112 89 119 93'],
    curious: ['M81 98 L95 98', 'M105 95 Q112 88 119 91'],
    surprised: ['M81 92 Q88 87 95 92', 'M105 92 Q112 87 119 92'],
    sleepy: ['M82 102 L95 101', 'M105 101 L118 102'],
    listening: ['M81 97 Q88 95 95 98', 'M105 98 Q112 95 119 97']
  };
  const [l, r] = paths[mood];
  return (
    <g stroke="#1c130c" strokeWidth="2.6" fill="none" strokeLinecap="round">
      <path d={l} />
      <path d={r} />
    </g>);

}

function Mouth({ mood, open }: {mood: GanganMood;open: boolean;}) {
  if (open) {
    return <ellipse cx="100" cy="129" rx="6" ry="5" fill="#1c130c" />;
  }
  switch (mood) {
    case 'excited':
      return (
        <g>
          <path d="M88 125 Q100 142 112 125 Z" fill="#1c130c" />
          <path d="M94 133 Q100 138 106 133 Q100 131 94 133 Z" fill="#e56a4f" />
        </g>);

    case 'curious':
      return <circle cx="104" cy="129" r="3" fill="#1c130c" />;
    case 'surprised':
      return <ellipse cx="100" cy="130" rx="5" ry="6" fill="#1c130c" />;
    case 'sleepy':
      return <path d="M95 129 Q100 131 105 129" stroke="#1c130c" strokeWidth="2.4" fill="none" strokeLinecap="round" />;
    case 'listening':
      return <path d="M93 128 Q100 132 107 128" stroke="#1c130c" strokeWidth="2.4" fill="none" strokeLinecap="round" />;
    default:
      return <path d="M90 126 Q100 137 110 126" stroke="#1c130c" strokeWidth="2.6" fill="none" strokeLinecap="round" />;
  }
}