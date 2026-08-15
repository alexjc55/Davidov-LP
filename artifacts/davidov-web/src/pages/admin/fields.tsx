import { useRef, useState } from 'react';
import type { Field } from './config';
import { useT } from './i18n';
import { adminApi } from './api';

// Shared styles — plain, functional admin look (brand accents only).
export const inputCls =
  'w-full bg-white border border-black/20 px-3 py-2 text-[14px] text-black focus:border-[#B8890A] focus:outline-none';
export const btnCls =
  'px-4 py-2 bg-[#0A0A0A] text-white text-[13px] font-bold hover:bg-[#F5B400] hover:text-black transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default';
export const btnGhostCls =
  'px-3 py-1.5 border border-black/20 text-[12px] font-bold text-black/60 hover:border-[#B8890A] hover:text-black transition-colors cursor-pointer disabled:opacity-40';

export type FormValues = Record<string, unknown>;

function UploadControl({
  value,
  accept,
  onChange,
}: {
  value: string;
  accept: string;
  onChange: (url: string) => void;
}) {
  const t = useT();
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isImage = /\.(jpg|jpeg|png|webp)(\?|$)/i.test(value) || value.startsWith('/images/');
  return (
    <div>
      <div className="flex gap-2">
        <input
          className={inputCls}
          dir="ltr"
          value={value}
          placeholder="/api/media/… או /images/…"
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          className={btnGhostCls}
          disabled={busy}
          onClick={() => ref.current?.click()}
        >
          {busy ? t('מעלה…') : t('העלאה')}
        </button>
        <input
          ref={ref}
          type="file"
          accept={accept}
          className="hidden"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (!f) return;
            setBusy(true);
            setError(null);
            try {
              const { url } = await adminApi.upload(f);
              onChange(url);
            } catch {
              setError(t('העלאה נכשלה — בדקו סוג קובץ (JPG/PNG/WEBP/PDF) וגודל (עד 15MB).'));
            } finally {
              setBusy(false);
            }
          }}
        />
      </div>
      {error && <div className="text-red-600 text-[12px] mt-1">{error}</div>}
      {value && isImage && (
        <img src={value} alt="" className="mt-2 h-20 object-cover border border-black/10" />
      )}
      {value && !isImage && (
        <a href={value} target="_blank" rel="noreferrer" className="block mt-1 text-[12px] text-[#B8890A] underline" dir="ltr">
          {value}
        </a>
      )}
    </div>
  );
}

export function FieldInput({
  field,
  value,
  onChange,
}: {
  field: Field;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  switch (field.type) {
    case 'boolean':
      return (
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) => onChange(e.target.checked)}
            className="w-4 h-4 accent-[#F5B400]"
          />
          <span className="text-[13px] text-black/70">{field.label}</span>
        </label>
      );
    case 'number':
      return (
        <input
          className={inputCls}
          dir="ltr"
          type="number"
          value={value === null || value === undefined ? '' : String(value)}
          onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
        />
      );
    case 'textarea':
      return (
        <textarea
          className={`${inputCls} min-h-[90px]`}
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case 'stringlist':
      return (
        <textarea
          className={`${inputCls} min-h-[110px]`}
          value={Array.isArray(value) ? (value as string[]).join('\n') : ''}
          onChange={(e) => onChange(e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))}
        />
      );
    case 'pairlist':
      return (
        <PairListInput
          value={Array.isArray(value) ? (value as Record<string, string>[]) : []}
          onChange={onChange}
          pairs={field.pairs ?? { keys: ['label', 'value'], labels: ['שם', 'ערך'] }}
        />
      );
    case 'json':
      return <JsonInput value={value} onChange={onChange} hint={field.hint} />;
    case 'imagelist':
      return <ImageListInput value={Array.isArray(value) ? (value as string[]) : []} onChange={onChange} />;
    case 'drawinglist':
      return <DrawingListInput value={Array.isArray(value) ? (value as Drawing[]) : []} onChange={onChange} />;
    case 'image':
      return <UploadControl value={String(value ?? '')} accept=".jpg,.jpeg,.png,.webp" onChange={onChange} />;
    case 'file':
      return <UploadControl value={String(value ?? '')} accept=".pdf,.jpg,.jpeg,.png,.webp" onChange={onChange} />;
    default:
      return (
        <input className={inputCls} value={String(value ?? '')} onChange={(e) => onChange(e.target.value)} />
      );
  }
}

function ImageListInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const t = useT();
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-2">
      {value.map((url, i) => (
        <div key={`${url}-${i}`} className="flex items-center gap-2 border border-black/10 p-2">
          <img src={url} alt="" className="h-14 w-20 object-cover border border-black/10 shrink-0" />
          <span className="flex-1 text-[11px] font-mono text-black/50 break-all" dir="ltr">{url}</span>
          <button type="button" className={btnGhostCls} onClick={() => move(i, -1)} disabled={i === 0} title={t('למעלה')}>↑</button>
          <button type="button" className={btnGhostCls} onClick={() => move(i, 1)} disabled={i === value.length - 1} title={t('למטה')}>↓</button>
          <button type="button" className={btnGhostCls} onClick={() => onChange(value.filter((_, k) => k !== i))}>{t('הסרה')}</button>
        </div>
      ))}
      <button type="button" className={btnGhostCls} disabled={busy} onClick={() => ref.current?.click()}>
        {busy ? t('מעלה…') : t('+ הוספת תמונה')}
      </button>
      <input
        ref={ref}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        multiple
        className="hidden"
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = '';
          if (!files.length) return;
          setBusy(true);
          setError(null);
          try {
            const urls: string[] = [];
            for (const f of files) {
              const { url } = await adminApi.upload(f);
              urls.push(url);
            }
            onChange([...value, ...urls]);
          } catch {
            setError(t('העלאה נכשלה — בדקו סוג קובץ (JPG/PNG/WEBP) וגודל (עד 15MB).'));
          } finally {
            setBusy(false);
          }
        }}
      />
      {error && <div className="text-red-600 text-[12px]">{error}</div>}
    </div>
  );
}

type Drawing = { title: string; url: string; type: 'pdf' | 'image'; preview?: string };

function DrawingListInput({ value, onChange }: { value: Drawing[]; onChange: (v: Drawing[]) => void }) {
  const t = useT();
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const update = (i: number, patch: Partial<Drawing>) =>
    onChange(value.map((d, k) => (k === i ? { ...d, ...patch } : d)));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-2">
      {value.map((d, i) => (
        <div key={`${d.url}-${i}`} className="flex items-center gap-2 border border-black/10 p-2">
          {(d.preview || d.type === 'image') && (
            <img src={d.preview || d.url} alt="" className="h-16 w-14 object-cover object-top border border-black/10 shrink-0 bg-white" />
          )}
          {!d.preview && d.type === 'pdf' && (
            <span className="h-16 w-14 shrink-0 border border-black/10 flex items-center justify-center text-[10px] font-mono text-black/40">PDF</span>
          )}
          <div className="flex-1 min-w-0">
            <input
              className={inputCls}
              value={d.title}
              placeholder={t('שם השרטוט (למשל: תוכנית מעקה — קומה 2)')}
              onChange={(e) => update(i, { title: e.target.value })}
            />
            <a href={d.url} target="_blank" rel="noreferrer" className="block mt-1 text-[11px] font-mono text-[#B8890A] underline truncate" dir="ltr">
              {d.url}
            </a>
          </div>
          <button type="button" className={btnGhostCls} onClick={() => move(i, -1)} disabled={i === 0} title={t('למעלה')}>↑</button>
          <button type="button" className={btnGhostCls} onClick={() => move(i, 1)} disabled={i === value.length - 1} title={t('למטה')}>↓</button>
          <button type="button" className={btnGhostCls} onClick={() => onChange(value.filter((_, k) => k !== i))}>{t('הסרה')}</button>
        </div>
      ))}
      <button type="button" className={btnGhostCls} disabled={busy} onClick={() => ref.current?.click()}>
        {busy ? t('מעלה…') : t('+ הוספת שרטוט (PDF / תמונה)')}
      </button>
      <input
        ref={ref}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        multiple
        className="hidden"
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = '';
          if (!files.length) return;
          setBusy(true);
          setError(null);
          try {
            const added: Drawing[] = [];
            for (const f of files) {
              const { url, contentType, previewUrl } = await adminApi.upload(f);
              const isPdf = contentType === 'application/pdf';
              added.push({
                title: f.name.replace(/\.[^.]+$/, ''),
                url,
                type: isPdf ? 'pdf' : 'image',
                ...(isPdf && previewUrl ? { preview: previewUrl } : {}),
              });
            }
            onChange([...value, ...added]);
          } catch {
            setError(t('העלאה נכשלה — בדקו סוג קובץ (PDF/JPG/PNG/WEBP) וגודל (עד 15MB).'));
          } finally {
            setBusy(false);
          }
        }}
      />
      {error && <div className="text-red-600 text-[12px]">{error}</div>}
    </div>
  );
}

function PairListInput({
  value,
  onChange,
  pairs,
}: {
  value: Record<string, string>[];
  onChange: (v: Record<string, string>[]) => void;
  pairs: NonNullable<Field['pairs']>;
}) {
  const t = useT();
  const [k1, k2] = pairs.keys;
  const [l1, l2] = pairs.labels;
  const [p1, p2] = pairs.placeholders ?? ['', ''];
  const update = (i: number, key: string, v: string) =>
    onChange(value.map((row, k) => (k === i ? { ...row, [key]: v } : row)));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-2">
      {value.map((row, i) => (
        <div key={i} className="flex items-center gap-2 border border-black/10 p-2">
          <div className="flex-1 grid grid-cols-2 gap-2">
            <div>
              <div className="text-[11px] text-black/40 mb-0.5">{t(l1)}</div>
              <input className={inputCls} value={row[k1] ?? ''} placeholder={t(p1)} onChange={(e) => update(i, k1, e.target.value)} />
            </div>
            <div>
              <div className="text-[11px] text-black/40 mb-0.5">{t(l2)}</div>
              <input className={inputCls} value={row[k2] ?? ''} placeholder={t(p2)} onChange={(e) => update(i, k2, e.target.value)} />
            </div>
          </div>
          <button type="button" className={btnGhostCls} onClick={() => move(i, -1)} disabled={i === 0} title={t('למעלה')}>↑</button>
          <button type="button" className={btnGhostCls} onClick={() => move(i, 1)} disabled={i === value.length - 1} title={t('למטה')}>↓</button>
          <button type="button" className={btnGhostCls} onClick={() => onChange(value.filter((_, k) => k !== i))}>{t('הסרה')}</button>
        </div>
      ))}
      <button type="button" className={btnGhostCls} onClick={() => onChange([...value, { [k1]: '', [k2]: '' }])}>
        {t('+ הוספה')}
      </button>
    </div>
  );
}

function JsonInput({ value, onChange, hint }: { value: unknown; onChange: (v: unknown) => void; hint?: string }) {
  const t = useT();
  const [text, setText] = useState(() => JSON.stringify(value ?? [], null, 1));
  const [invalid, setInvalid] = useState(false);
  return (
    <div>
      <textarea
        className={`${inputCls} min-h-[100px] font-mono text-[12px] ${invalid ? 'border-red-500' : ''}`}
        dir="ltr"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          try {
            onChange(JSON.parse(e.target.value));
            setInvalid(false);
          } catch {
            setInvalid(true);
          }
        }}
      />
      {invalid && <div className="text-red-600 text-[12px] mt-1">{t('JSON לא תקין — השינוי לא יישמר')}</div>}
      {hint && <div className="text-black/40 text-[11px] mt-1 font-mono" dir="ltr">{hint}</div>}
    </div>
  );
}

// Normalize values before sending: '' → null for nullable fields, validate required.
export function prepareValues(fields: Field[], values: FormValues): { data: FormValues; errors: string[] } {
  const data: FormValues = {};
  const errors: string[] = [];
  for (const f of fields) {
    let v = values[f.name];
    if (typeof v === 'string') v = v.trim();
    // Drop pairlist rows the operator left completely empty.
    if (f.type === 'pairlist' && Array.isArray(v)) {
      v = (v as Record<string, string>[]).filter((row) =>
        Object.values(row).some((s) => String(s ?? '').trim() !== '')
      );
    }
    if ((v === '' || v === undefined) && f.nullable) v = null;
    if (f.required && (v === '' || v === null || v === undefined)) {
      errors.push(`שדה חובה: ${f.label}`);
      continue;
    }
    if (v !== undefined) data[f.name] = v;
  }
  return { data, errors };
}
