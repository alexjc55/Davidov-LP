import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

type Advantage = {
  id: string;
  title: string;
  intro: string;
  paragraphs: string[];
  bulletsTitle?: string;
  bullets?: string[];
  closing?: string;
  stat?: { value: string; label: string };
};

const ADVANTAGES: Advantage[] = [
  {
    id: '01',
    title: 'ליווי אישי לכל פרויקט',
    intro: 'מנהל פרויקט אישי מלווה כל פרויקט מהמדידה הראשונה ועד המסירה.',
    paragraphs: [
      'בכל פרויקט מוצמד מנהל פרויקט אישי, המלווה אותו בכל שלבי העבודה — מהמדידה הראשונה ואישור הפתרונות הטכניים ועד להתקנה ולחתימה על פרוטוקול מסירת העבודה.',
    ],
    closing: 'מנהל פרויקט אחד אחראי על התהליך ומלווה את הלקוח לאורך כל הדרך.',
  },
  {
    id: '02',
    title: 'ייעוץ הנדסי לכל מוצר',
    intro: 'כל מוצר מתוכנן באופן אישי בליווי טכנולוג/מהנדס החברה.',
    paragraphs: [
      'כל מוצר מתוכנן באופן אישי בהתאם לדרישות הפרויקט.',
      'האדריכל והלקוח מקבלים ייעוץ מקצועי מטכנולוג/מהנדס החברה, המסייע בבחירת הפתרון הטכני המתאים ביותר בהתאם ל:',
    ],
    bullets: [
      'התכנון האדריכלי',
      'מיקום ההתקנה',
      'דרישות הבטיחות',
      'תקני הבנייה',
      'המאפיינים הקונסטרוקטיביים של המבנה',
    ],
    closing: 'המטרה היא למצוא מראש את הפתרון הנכון מבחינה הנדסית ומעשית, ולא רק לייצר את המוצר.',
  },
  {
    id: '03',
    title: 'תכנון מקצועי בתלת־ממד',
    intro: 'לכל מוצר מפותחים שרטוטים מפורטים בתלת־ממד, המאושרים לפני הייצור.',
    paragraphs: [
      'בחברה עובדים 5 מתכננים מקצועיים.',
      'לכל מוצר מפותחים שרטוטים מפורטים בתלת־ממד. לפני העברת המוצר לייצור, השרטוטים נשלחים לאדריכל לאישור.',
      'כך ניתן לבדוק מראש:',
    ],
    bullets: [
      'את המראה הסופי',
      'את הפתרון הקונסטרוקטיבי',
      'את המידות',
      'את נקודות החיבור והעיגון',
      'את ההתאמה לקונספט האדריכלי של הפרויקט',
    ],
    closing: 'הייצור מתחיל רק לאחר שהפתרון תוכנן ואושר.',
    stat: { value: '5', label: 'מתכננים מקצועיים' },
  },
  {
    id: '04',
    title: 'יכולות ייצור ללא מגבלה',
    intro: 'החברה עובדת עם 4 מפעלי ייצור מתמחים בסטנדרט אחיד.',
    paragraphs: [
      'לביצוע הפרויקטים החברה עובדת עם 4 מפעלי ייצור מתמחים, הפועלים בהתאם לסטנדרטים אחידים של DAVIDOV & CO LTD.',
      'כל המוצרים מיוצרים בהתאם לשרטוטי התלת־ממד ולמסמכי העבודה שאושרו.',
      'מודל הייצור הזה מאפשר:',
    ],
    bullets: [
      'לבצע מספר רב של פרויקטים במקביל',
      'להעביר הזמנות לייצור במהירות וללא תורים',
      'לעמוד בזמני האספקה שסוכמו',
      'לשמור על רמת איכות אחידה ללא קשר להיקף העבודה',
      'לשמור על עתודת כושר ייצור גם בתקופות עומס',
    ],
    stat: { value: '4', label: 'מפעלי ייצור מתמחים' },
  },
  {
    id: '05',
    title: 'צביעה בתנור מוסמכת של Epokol',
    intro: 'צביעה תעשייתית במפעל Epokol עם אחריות של 15 שנים על הציפוי.',
    paragraphs: [
      'כל מעקות המרפסות עוברים צביעה בתנור במפעל המתמחה Epokol, מהמפעלים המובילים בישראל בתחום הצביעה התעשייתית של קונסטרוקציות מתכת.',
      'הצביעה מתבצעת:',
    ],
    bullets: [
      'בטכנולוגיה תעשייתית ובהתאם לכל שלבי התהליך',
      'עם תעודת איכות רשמית של מפעל Epokol',
      'עם אחריות של 15 שנים על הציפוי',
      'עם עמידות גבוהה בפני קרינת UV',
      'בפני תנאי מזג אוויר',
      'בפני לחות וקורוזיה',
      'בהתאם לדרישות השימוש במעקות מתכת בתנאי האקלים בישראל',
    ],
    closing: 'התוצאה: ציפוי עמיד לאורך זמן, איכות יציבה וביטחון נוסף עבור הלקוח.',
    stat: { value: '15', label: 'שנות אחריות על הציפוי' },
  },
  {
    id: '06',
    title: 'מערך לוגיסטיקה עצמאי',
    intro: 'מערך לוגיסטי עצמאי המאפשר אספקה בזמן לאתרי בנייה באזור גוש דן.',
    paragraphs: [
      'לחברה מערך לוגיסטי עצמאי המאפשר אספקה בזמן לאתרי בנייה באזור גוש דן.',
      'המערך כולל:',
    ],
    bullets: [
      'מנהל/מתאם לוגיסטיקה האחראי על תיאום האספקות',
      'משאית בבעלות החברה',
      'שותפים קבועים עם משאיות המצוידות במנופי זרוע להובלה ופריקה של קונסטרוקציות מתכת גדולות',
    ],
    closing: 'החברה יכולה לתכנן בעצמה את לוחות האספקה, להגיב במהירות לשינויים באתר ולספק את המוצרים במועד שסוכם.',
  },
  {
    id: '07',
    title: 'צוותי התקנה מקצועיים',
    intro: '6 צוותי התקנה המתמחים בקונסטרוקציות מתכת בבנייה רוויה.',
    paragraphs: [
      'ב-DAVIDOV & CO LTD פועלים 6 צוותי התקנה מקצועיים המתמחים בהתקנת קונסטרוקציות מתכת בפרויקטים למגורים בבנייה רוויה.',
      '6 הצוותים מאפשרים:',
    ],
    bullets: [
      'לבצע התקנות במספר אתרי בנייה במקביל',
      'לעמוד בלוחות הזמנים שסוכמו',
      'להעביר משאבים בין פרויקטים בהתאם לצורך',
      'לשמור על סטנדרט התקנה אחיד',
      'לא להיות תלויים בקבלני משנה מזדמנים',
    ],
    stat: { value: '6', label: 'צוותי התקנה מקצועיים' },
  },
  {
    id: '08',
    title: 'בקרת איכות ומסירת הפרויקט',
    intro: 'קבלה משותפת של העבודה וחתימה על פרוטוקול מסירה מסודר.',
    paragraphs: [
      'לאחר סיום עבודות ההתקנה, מנהל הפרויקט מבצע קבלה משותפת של העבודה יחד עם נציג הלקוח.',
      'במסגרת הקבלה נבדקים:',
    ],
    bullets: [
      'התאמת העבודה לשרטוטים שאושרו',
      'איכות ההתקנה',
      'אמינות נקודות העיגון',
      'גיאומטריה ודיוק ההתקנה',
      'איכות הצביעה בתנור',
      'המראה האסתטי של המוצר המוגמר',
      'שלמות העבודה והציוד',
    ],
    closing: 'לאחר השלמת הבדיקה בהצלחה, מנהל הפרויקט והלקוח חותמים על פרוטוקול מסירת העבודה. הפרויקט נמסר רק לאחר בדיקה מלאה.',
  },
  {
    id: '09',
    title: 'מערכת CRM & ERP עצמאית לניהול פרויקטים',
    intro: 'מערכת אינטגרטיבית המאגדת את כל שלבי הפרויקט — מהפנייה ועד המסירה.',
    paragraphs: [
      'DAVIDOV & CO LTD משתמשת במערכת CRM & ERP אינטגרטיבית עצמאית המאגדת את כל שלבי הפרויקט — מהפנייה הראשונה של הלקוח ועד לחתימה על פרוטוקול המסירה.',
      'המערכת מאפשרת:',
    ],
    bullets: [
      'לעקוב אחר ביצוע ההזמנה בזמן אמת',
      'לראות את סטטוס הפרויקט בכל שלב',
      'לקבל מידע עדכני על הייצור, הלוגיסטיקה וההתקנה',
      'להגיב במהירות לשינויים ולבקשות הלקוח',
      'לשמור היסטוריה מלאה של כל פרויקט',
    ],
    closing: 'המערכת מאפשרת לצוות החברה לספק ללקוח בתוך דקות מידע עדכני על סטטוס ההזמנה. תהליך עבודה שקוף, מסודר ומבוקר דיגיטלית.',
  },
  {
    id: '10',
    title: 'אחריות מלאה כלפי הלקוח',
    intro: 'אחריות משפטית, חומרית ומקצועית מלאה לאיכות העבודה ולעמידה בהתחייבויות.',
    paragraphs: [
      'DAVIDOV & CO LTD פועלת בהתאם לחוקי מדינת ישראל ונושאת באחריות משפטית, חומרית ומקצועית מלאה לאיכות העבודה, למוצרים המסופקים ולעמידה בהתחייבויות החוזיות.',
      'החברה מתחייבת ל:',
    ],
    bullets: [
      'ביצוע העבודה בהתאם למסמכי התכנון שאושרו',
      'התאמת המוצרים לדרישות תקני הבנייה והתקנים בישראל',
      'שימוש בחומרים ובטכנולוגיות מוסמכים',
      'עמידה בהתחייבויות האחריות',
      'טיפול מהיר בליקויים במסגרת האחריות',
    ],
    closing: 'כל פרויקט מלווה על ידי מנהל אחראי עד להשלמת העבודה המלאה ולחתימה על פרוטוקול המסירה. אחריות אישית, מקצועית ושקיפות עד לתוצאה הסופית.',
  },
];

function AdvantageRow({ adv, isOpen, onToggle }: { adv: Advantage; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className={`border-b border-white/10 transition-colors duration-500 ${isOpen ? 'bg-white/[0.03]' : ''}`}>
      {/* Row header — always visible */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full text-right py-7 md:py-8 px-2 md:px-6 flex items-center gap-5 md:gap-8 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B400]"
      >
        <span className={`font-mono text-lg md:text-xl tabular-nums transition-colors duration-300 ${isOpen ? 'text-[#F5B400] font-bold' : 'text-white/30 group-hover:text-white/60'}`}>
          {adv.id}
        </span>

        <span className="flex-1 min-w-0">
          <span className={`block text-[20px] md:text-[26px] font-black leading-tight transition-colors duration-300 ${isOpen ? 'text-white' : 'text-white/75 group-hover:text-white'}`}>
            {adv.title}
          </span>
          <span className={`block text-[14px] md:text-[16px] mt-1 font-medium transition-colors duration-300 ${isOpen ? 'text-white/60' : 'text-white/35'}`}>
            {adv.intro}
          </span>
        </span>

        <span
          className={`flex-none w-10 h-10 md:w-12 md:h-12 border flex items-center justify-center transition-all duration-300 ${
            isOpen ? 'bg-[#F5B400] border-[#F5B400] text-[#0A0A0A] rotate-45' : 'border-white/20 text-white/60 group-hover:border-[#F5B400] group-hover:text-[#F5B400]'
          }`}
          aria-hidden="true"
        >
          <Plus size={20} />
        </span>
      </button>

      {/* Expanded body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-2 md:px-6 pb-10 md:pb-12 pr-[calc(0.5rem+1.25rem+1.25rem)] md:pr-[calc(1.5rem+1.75rem+2rem)]">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">

                {/* Text */}
                <div className="max-w-2xl">
                  {adv.paragraphs.map((p, i) => (
                    <p key={i} className="text-white/70 text-[16px] md:text-[17px] leading-relaxed font-medium mb-4">
                      {p}
                    </p>
                  ))}

                  {adv.bullets && (
                    <ul className="mb-5 space-y-2.5">
                      {adv.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-3 text-white/70 text-[15px] md:text-[16px] font-medium leading-relaxed">
                          <span className="mt-[9px] w-[7px] h-[7px] rotate-45 bg-[#F5B400] flex-none" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {adv.closing && (
                    <p className="text-white text-[16px] md:text-[17px] font-bold leading-relaxed border-r-2 border-[#F5B400] pr-4 mt-6">
                      {adv.closing}
                    </p>
                  )}
                </div>

                {/* Side: stat + visual placeholder */}
                <div className="flex flex-col gap-6">
                  {adv.stat && (
                    <div className="border border-[#F5B400]/40 p-6 relative">
                      <div className="absolute top-0 left-0 w-3 h-3 bg-[#F5B400]" />
                      <div className="font-mono text-[64px] md:text-[72px] font-bold text-[#F5B400] leading-none tabular-nums">
                        {adv.stat.value}
                      </div>
                      <div className="text-white font-bold text-[16px] mt-2">{adv.stat.label}</div>
                    </div>
                  )}

                  {/* Image placeholder — to be replaced with a real photo */}
                  <div className="hidden lg:flex aspect-[4/3] border border-white/10 bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,rgba(255,255,255,0.03)_10px,rgba(255,255,255,0.03)_11px)] items-center justify-center">
                    <span className="font-mono text-[10px] tracking-[0.25em] text-white/25 uppercase">
                      Photo — {adv.id}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Advantages() {
  const [openId, setOpenId] = useState<string | null>('01');

  return (
    <section className="bg-[#0A0A0A] bg-noise border-b border-white/5 relative" id="advantages">
      <div className="container mx-auto px-6 md:px-12 py-24 md:py-36">

        {/* Section Header */}
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row justify-between items-end gap-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="font-mono text-sm tracking-[0.3em] text-[#F5B400] mb-6 flex items-center gap-4 uppercase"
            >
              <span>{'{ 04 }'}</span>
              <span className="w-12 h-px bg-[#F5B400]/50" />
              <span className="text-white/70">WHY DAVIDOV</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[42px] md:text-[60px] lg:text-[72px] font-black text-white leading-[1.05] tracking-tight max-w-3xl text-metallic"
            >
              היתרונות שלנו
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full md:w-auto max-w-sm text-[18px] md:text-[20px] text-white/60 font-medium"
          >
            <strong className="text-white">10 יתרונות</strong> שהופכים כל פרויקט לתהליך מסודר, מבוקר ובטוח — מהייעוץ הראשון ועד למסירה.
          </motion.p>
        </div>

        {/* Accordion list */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="border-t border-white/10"
        >
          {ADVANTAGES.map((adv) => (
            <AdvantageRow
              key={adv.id}
              adv={adv}
              isOpen={openId === adv.id}
              onToggle={() => setOpenId(openId === adv.id ? null : adv.id)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
