import Image from 'next/image';

/** Single source for the Inspector Crit mascot artwork (public/images). */
export const INSPECTOR_CRIT_SRC = '/images/inspector-crit.svg';

/** Emotion poses. Omit `emotion` for the default (neutral) Crit. */
export type CritEmotion =
  | 'angry'
  | 'celebration'
  | 'curious'
  | 'explaining'
  | 'givinghint'
  | 'happy'
  | 'sad'
  | 'thinking';

// Every pose is drawn at the same scale in the source SVGs, so sizing them by their own canvas
// (relative to the base canvas height) keeps Crit the same size across poses; props such as
// confetti or the speech bubble just widen the canvas.
const BASE_H = 230.54846;
const BASE = { src: INSPECTOR_CRIT_SRC, w: 198.31541, h: BASE_H };
const POSES: Record<CritEmotion, { src: string; w: number; h: number }> = {
  angry:       { src: '/images/crit/angry.svg',       w: 209.1393,  h: 230.54846 },
  celebration: { src: '/images/crit/celebration.svg', w: 229.57478, h: 230.54847 },
  curious:     { src: '/images/crit/curious.svg',     w: 209.37737, h: 230.54845 },
  explaining:  { src: '/images/crit/explaining.svg',  w: 242.49572, h: 229.79724 },
  givinghint:  { src: '/images/crit/givingahint.svg', w: 223.67862, h: 230.69279 },
  happy:       { src: '/images/crit/happy.svg',       w: 230.0119,  h: 230.54848 },
  sad:         { src: '/images/crit/sad.svg',         w: 179.56895, h: 198.94615 },
  thinking:    { src: '/images/crit/thinking.svg',    w: 195.14281, h: 230.42849 },
};

interface InspectorCritProps {
  /** Rendered height of the base pose in px; other poses scale to match (width follows the artwork). */
  height: number;
  /** Which pose to show; defaults to the neutral Crit. */
  emotion?: CritEmotion;
  className?: string;
  priority?: boolean;
  /** Purely decorative use (e.g. avatar beside a visible name): hides it from screen readers. */
  decorative?: boolean;
}

/** Inspector Crit mascot — transparent artwork rendered without distortion. */
export default function InspectorCrit({ height, emotion, className, priority, decorative }: InspectorCritProps) {
  const pose = emotion ? POSES[emotion] : BASE;
  const scale = height / BASE_H;
  const w = Math.round(pose.w * scale);
  const h = Math.round(pose.h * scale);
  return (
    <Image
      src={pose.src}
      alt={decorative ? '' : 'Inspector Crit'}
      width={w}
      height={h}
      className={className}
      style={{ objectFit: 'contain', width: w, height: h }}
      priority={priority}
      unoptimized   // all poses are SVGs: skip the image optimizer
    />
  );
}
