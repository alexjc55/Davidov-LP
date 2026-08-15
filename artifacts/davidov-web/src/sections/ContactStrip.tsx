import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGetSiteSettings, useListLeadProjectTypes } from '@workspace/api-client-react';
import { defaultSiteSettings } from '../data/defaults';

// { 09 } — CTA "בואו נדבר על הפרויקט": project inquiry form.
// Leads are stored in the DB (leads table); attachments go to object storage.
// Project types are DB-driven (lead_project_types) — Admin-ready.

const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 10 * 1024 * 1024;

const inputClass =
  'w-full bg-white border border-[#0A0A0A]/70 px-4 py-3 text-[#0A0A0A] text-[15px] placeholder:text-black/30 focus:border-[#B8890A] focus:outline-none transition-colors';

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <label htmlFor={htmlFor} className="block text-[14px] font-black tracking-wide text-[#0A0A0A] mb-2">
      {children}
    </label>
  );
}

export function ContactStrip() {
  const { data: settings = defaultSiteSettings } = useGetSiteSettings();
  const { data: projectTypes = [] } = useListLeadProjectTypes();

  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptFile = (f: File) => {
    if (!ALLOWED_TYPES.includes(f.type)) {
      setFileError('סוג הקובץ אינו נתמך. ניתן לצרף PDF / JPG / PNG / WEBP.');
      return;
    }
    if (f.size > MAX_SIZE) {
      setFileError('הקובץ גדול מדי. הגודל המרבי הוא 10MB.');
      return;
    }
    setFileError(null);
    setFile(f);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);
    try {
      const fd = new FormData(e.currentTarget);
      if (file) fd.set('attachment', file);
      else fd.delete('attachment');
      const res = await fetch(`${import.meta.env.BASE_URL}api/leads`, {
        method: 'POST',
        body: fd,
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        if (body.error === 'file_too_large') setSubmitError('הקובץ גדול מדי. הגודל המרבי הוא 10MB.');
        else if (body.error === 'invalid_file_type') setSubmitError('סוג הקובץ אינו נתמך. ניתן לצרף PDF / JPG / PNG / WEBP.');
        else if (res.status === 429) setSubmitError('נשלחו יותר מדי פניות. נסו שוב מאוחר יותר.');
        else setSubmitError('אירעה שגיאה בשליחה. נסו שוב או פנו אלינו ישירות.');
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError('אירעה שגיאה בשליחה. נסו שוב או פנו אלינו ישירות.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#1B1D1F] bg-noise border-t-4 border-[#F5B400] scroll-mt-24 relative overflow-hidden" dir="rtl">
      <div className="container mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Right (RTL first): title + text + contact details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="font-mono text-[11px] md:text-sm tracking-widest md:tracking-[0.3em] text-[#F5B400] mb-6 flex items-center gap-3 md:gap-4 uppercase flex-wrap">
              <span className="whitespace-nowrap flex-none">{'{ 09 }'}</span>
              <span className="w-8 md:w-12 h-px bg-[#F5B400]/50 flex-none" />
              <span className="text-white/70">CONTACT</span>
            </div>
            <h2 className="text-[36px] sm:text-[42px] md:text-[56px] font-black text-white leading-[1.05] tracking-tight text-metallic whitespace-pre-line break-words">
              {settings.ctaHeadline ?? 'יש לכם פרויקט?\nבואו נדבר.'}
            </h2>
            <p className="mt-6 text-white/55 text-[16px] md:text-[17px] leading-relaxed max-w-md whitespace-pre-line">
              {settings.ctaDescription ?? 'שלחו לנו פרטים ראשוניים על הפרויקט.\nהצוות שלנו יבחן את הבקשה ויחזור אליכם להמשך.'}
            </p>

            <div className="mt-12 flex flex-col gap-3 items-start border-t border-white/10 pt-8">
              <a
                href={`tel:${settings.phone}`}
                className="text-xl md:text-2xl font-black text-white hover:text-[#F5B400] transition-colors tabular-nums whitespace-nowrap"
                dir="ltr"
              >
                {settings.phone}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="text-base md:text-lg font-bold text-white/60 hover:text-[#F5B400] transition-colors break-all"
                dir="ltr"
              >
                {settings.email}
              </a>
              <div className="font-mono text-[13px] md:text-xs text-white/30 tracking-widest uppercase mt-4">
                {settings.companyName} — {settings.companyTagline}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-[#F5F5F3] p-6 md:p-10 relative"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="py-16 text-center"
                  role="status"
                >
                  <div className="w-3 h-3 bg-[#B8890A] mx-auto mb-8" aria-hidden="true" />
                  <p className="text-[26px] md:text-[32px] font-black text-[#0A0A0A] leading-tight whitespace-pre-line">
                    {settings.ctaSuccessMessage ?? 'תודה.\nפרטי הפרויקט התקבלו בהצלחה.'}
                  </p>
                  <p className="mt-6 text-black/55 text-[16px]">הצוות שלנו יחזור אליכם בהמשך.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={onSubmit}
                  noValidate={false}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-6">
                    <div>
                      <FieldLabel htmlFor="lead-name">שם מלא *</FieldLabel>
                      <input id="lead-name" name="name" required minLength={2} className={inputClass} autoComplete="name" />
                    </div>
                    <div>
                      <FieldLabel htmlFor="lead-company">שם החברה</FieldLabel>
                      <input id="lead-company" name="company" className={inputClass} autoComplete="organization" />
                    </div>
                    <div>
                      <FieldLabel htmlFor="lead-phone">טלפון *</FieldLabel>
                      <input id="lead-phone" name="phone" type="tel" required minLength={7} className={inputClass} autoComplete="tel" dir="ltr" style={{ textAlign: 'right' }} />
                    </div>
                    <div>
                      <FieldLabel htmlFor="lead-email">אימייל *</FieldLabel>
                      <input id="lead-email" name="email" type="email" required className={inputClass} autoComplete="email" dir="ltr" style={{ textAlign: 'right' }} />
                    </div>
                    <div className="sm:col-span-2">
                      <FieldLabel htmlFor="lead-type">סוג הפרויקט *</FieldLabel>
                      <select id="lead-type" name="projectType" required defaultValue="" className={`${inputClass} appearance-none cursor-pointer [&>option]:bg-white break-words max-w-full text-ellipsis overflow-hidden`}>
                        <option value="" disabled>
                          בחרו סוג פרויקט
                        </option>
                        {projectTypes.map((t) => (
                          <option key={t.id} value={t.label}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <FieldLabel htmlFor="lead-message">תיאור קצר של הפרויקט</FieldLabel>
                      <textarea id="lead-message" name="message" rows={4} className={`${inputClass} resize-none`} />
                    </div>

                    {/* File upload */}
                    <div className="sm:col-span-2">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png,.webp"
                        className="sr-only"
                        id="lead-file"
                        tabIndex={-1}
                        aria-hidden="true"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) acceptFile(f);
                          e.target.value = '';
                        }}
                      />
                      {file ? (
                        <div className="flex items-center justify-between gap-4 border border-[#B8890A]/50 bg-white px-4 py-3">
                          <div className="min-w-0">
                            <p className="text-[#0A0A0A] text-[14px] font-bold truncate" dir="ltr" style={{ textAlign: 'right' }}>
                              {file.name}
                            </p>
                            <p className="font-mono text-[13px] md:text-[11px] text-black/40 mt-0.5">{(file.size / 1024 / 1024).toFixed(1)}MB</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setFile(null)}
                            className="font-mono text-[13px] md:text-[11px] tracking-widest text-black/50 hover:text-[#B8890A] transition-colors flex-none whitespace-nowrap"
                          >
                            הסרה ✕
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          onDragOver={(e) => {
                            e.preventDefault();
                            setDragOver(true);
                          }}
                          onDragLeave={() => setDragOver(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setDragOver(false);
                            const f = e.dataTransfer.files?.[0];
                            if (f) acceptFile(f);
                          }}
                          className={`w-full border border-dashed px-4 py-5 text-center transition-colors ${
                            dragOver ? 'border-[#B8890A] bg-[#B8890A]/5' : 'border-[#0A0A0A]/60 hover:border-[#0A0A0A]'
                          }`}
                        >
                          <span className="block text-[#0A0A0A] text-[15px] font-black">צרפו שרטוט או חומר נוסף</span>
                          <span className="block font-mono text-[12px] md:text-[11px] tracking-[0.1em] md:tracking-[0.2em] text-black/40 mt-1.5">PDF / JPG / PNG / WEBP — עד 10MB</span>
                        </button>
                      )}
                      {fileError && (
                        <p className="mt-2 text-[13px] text-[#8A6400]" role="alert">
                          {fileError}
                        </p>
                      )}
                    </div>
                  </div>

                  {submitError && (
                    <p className="mt-6 text-[14px] text-[#8A6400]" role="alert">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-8 w-full bg-[#F5B400] text-[#0A0A0A] font-black text-[16px] py-4 hover:bg-[#0A0A0A] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'שולח…' : (settings.ctaButtonText ?? 'שלחו את פרטי הפרויקט')}
                  </button>

                  <p className="mt-4 font-mono text-[10.5px] text-black/40 tracking-wide text-center">
                    הפרטים שנמסרו משמשים לצורך יצירת קשר בנוגע לפנייה בלבד.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
