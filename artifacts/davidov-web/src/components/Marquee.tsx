import { useReducedMotion } from 'framer-motion';

const MARQUEE_ITEMS = [
  'הנדסה מקיפה',
  'תכנון קונסטרוקטיבי',
  'ייצור מתקדם',
  'לוגיסטיקה חכמה',
  'בקרת איכות',
  'מסירה לשטח',
  'התקנה בטוחה',
  'ניהול פרויקטים',
];

function Track() {
  return (
    <div className="flex items-center gap-12 pl-12 flex-none">
      {MARQUEE_ITEMS.map((item) => (
        <div key={item} className="flex items-center gap-12 text-[#0A0A0A]">
          <span className="text-[18px] font-black tracking-tight uppercase leading-none mt-1 whitespace-nowrap">
            {item}
          </span>
          <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full overflow-hidden bg-[#F5B400] py-4 border-y-4 border-[#0A0A0A] flex items-center" aria-hidden="true">
      <div
        className="flex items-center marquee-track"
        style={reduceMotion ? { animation: 'none' } : undefined}
      >
        {/* Two identical copies; CSS animates exactly -50% for a seamless loop */}
        <Track />
        <Track />
      </div>
    </div>
  );
}
