import { useCallback, useEffect, useState } from 'react';
import { adminApi, ApiError } from './api';
import { collections, singletons, settingsGroups, type CollectionConfig, type Field } from './config';
import { FieldInput, prepareValues, btnCls, btnGhostCls, inputCls, type FormValues } from './fields';
import { AdminLangProvider, useAdminLang, useT } from './i18n';

// Simple, functional admin panel. Not part of the public design system on purpose.

type NavItem = { id: string; label: string };
type NavGroup = { title: string; items: NavItem[] };

const NAV: NavGroup[] = [
  {
    title: 'CONTENT',
    items: [
      { id: 'singleton:hero', label: 'Hero' },
      { id: 'singleton:positioning', label: 'Positioning' },
      { id: 'col:core-domains', label: 'תחומי ליבה' },
      { id: 'col:capabilities', label: 'תחומי פעילות' },
      { id: 'col:advantages', label: 'יתרונות' },
      { id: 'col:lifecycle-steps', label: 'מחזור חיי פרויקט' },
      { id: 'col:capability-stats', label: 'נתונים מספריים' },
      { id: 'col:product-journey', label: 'מהשרטוט למוצר' },
    ],
  },
  {
    title: 'PROJECTS',
    items: [{ id: 'col:projects', label: 'כל הפרויקטים' }],
  },
  {
    title: 'LEADS',
    items: [{ id: 'leads', label: 'פניות' }],
  },
  {
    title: 'SETTINGS',
    items: [
      { id: 'settings:contact', label: 'פרטי קשר' },
      { id: 'settings:cta', label: 'CTA / טופס' },
      { id: 'settings:footer', label: 'Footer' },
      { id: 'settings:seo', label: 'SEO / קידום' },
      { id: 'settings:leads-webhook', label: 'וובהוק לפניות' },
      { id: 'settings:analytics', label: 'אנליטיקס ומעקב' },
      { id: 'settings:site', label: 'הגדרות אתר' },
      { id: 'col:lead-project-types', label: 'סוגי פרויקט' },
    ],
  },
];

function Login({ onSuccess }: { onSuccess: () => void }) {
  const t = useT();
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-6" dir="rtl">
      <form
        className="bg-[#F5F5F3] p-8 w-full max-w-sm"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError(null);
          try {
            await adminApi.login(password);
            onSuccess();
          } catch (err) {
            setError(
              err instanceof ApiError && err.status === 503
                ? t('סיסמת מנהל לא הוגדרה במערכת (ADMIN_PASSWORD).')
                : err instanceof ApiError && err.status === 429
                  ? t('יותר מדי ניסיונות. נסו שוב מאוחר יותר.')
                  : t('סיסמה שגויה.')
            );
          } finally {
            setBusy(false);
          }
        }}
      >
        <div className="font-mono text-[11px] tracking-[0.25em] text-[#B8890A] mb-2">DAVIDOV — ADMIN</div>
        <h1 className="text-[22px] font-black text-black mb-6">{t('כניסת מנהל')}</h1>
        <input
          type="password"
          className={inputCls}
          placeholder={t('סיסמה')}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
        />
        {error && <div className="text-red-600 text-[13px] mt-2">{error}</div>}
        <button type="submit" className={`${btnCls} w-full mt-4`} disabled={busy || password.length === 0}>
          {busy ? t('מתחבר…') : t('כניסה')}
        </button>
      </form>
    </div>
  );
}

function CollectionPanel({ config }: { config: CollectionConfig }) {
  const t = useT();
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [editing, setEditing] = useState<Record<string, unknown> | 'new' | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setRows(await adminApi.list(config.key));
  }, [config.key]);

  useEffect(() => {
    setEditing(null);
    reload().catch(() => setMessage(t('טעינה נכשלה')));
  }, [reload]);

  const move = async (idx: number, dir: -1 | 1) => {
    const next = [...rows];
    const [row] = next.splice(idx, 1);
    next.splice(idx + dir, 0, row);
    setRows(next);
    await adminApi.reorder(config.key, next.map((r) => Number(r.id)));
    await reload();
  };

  const publishedKey = config.hasPublished;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[20px] font-black text-black">{t(config.title)}</h2>
        <button className={btnCls} onClick={() => setEditing('new')}>
          {t('+ הוספה')}
        </button>
      </div>
      {message && <div className="text-red-600 text-[13px] mb-3">{message}</div>}

      {editing !== null ? (
        <EntityForm
          fields={config.fields}
          initial={editing === 'new' ? {} : editing}
          onCancel={() => setEditing(null)}
          onSave={async (data) => {
            if (editing === 'new') await adminApi.create(config.key, data);
            else await adminApi.update(config.key, Number((editing as Record<string, unknown>).id), data);
            setEditing(null);
            await reload();
          }}
          onDelete={
            editing !== 'new' && config.canDelete
              ? async () => {
                  if (!window.confirm(t('למחוק פריט זה? פעולה זו אינה הפיכה.'))) return;
                  await adminApi.remove(config.key, Number((editing as Record<string, unknown>).id));
                  setEditing(null);
                  await reload();
                }
              : undefined
          }
        />
      ) : (
        <div className="border border-black/10 divide-y divide-black/10 bg-white">
          {rows.map((r, idx) => (
            <div key={String(r.id)} className="flex items-center gap-3 px-4 py-3">
              <span className="font-mono text-[11px] text-black/40 w-8">{String(idx + 1).padStart(2, '0')}</span>
              <button
                className="flex-1 text-right text-[14px] font-bold text-black hover:text-[#B8890A] cursor-pointer"
                onClick={() => setEditing(r)}
              >
                {config.listTitle(r)}
              </button>
              {publishedKey && (
                <button
                  className={`text-[11px] font-mono px-2 py-1 border cursor-pointer ${
                    r[publishedKey] ? 'border-green-600 text-green-700' : 'border-black/20 text-black/40'
                  }`}
                  title={t('לחיצה משנה סטטוס פרסום')}
                  onClick={async () => {
                    await adminApi.update(config.key, Number(r.id), { [publishedKey]: !r[publishedKey] });
                    await reload();
                  }}
                >
                  {r[publishedKey] ? 'PUBLISHED' : 'HIDDEN'}
                </button>
              )}
              <div className="flex gap-1">
                <button className={btnGhostCls} disabled={idx === 0} onClick={() => move(idx, -1)} title={t('למעלה')}>
                  ↑
                </button>
                <button
                  className={btnGhostCls}
                  disabled={idx === rows.length - 1}
                  onClick={() => move(idx, 1)}
                  title={t('למטה')}
                >
                  ↓
                </button>
              </div>
            </div>
          ))}
          {rows.length === 0 && <div className="px-4 py-6 text-black/40 text-[13px]">{t('אין פריטים.')}</div>}
        </div>
      )}
    </div>
  );
}

function EntityForm({
  fields,
  initial,
  onSave,
  onCancel,
  onDelete,
}: {
  fields: Field[];
  initial: FormValues;
  onSave: (data: FormValues) => Promise<void>;
  onCancel: () => void;
  onDelete?: () => Promise<void>;
}) {
  const t = useT();
  const [values, setValues] = useState<FormValues>(() => ({ ...initial }));
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <form
      className="bg-white border border-black/10 p-6 space-y-5"
      onSubmit={async (e) => {
        e.preventDefault();
        const { data, errors: errs } = prepareValues(fields, values);
        setErrors(errs);
        if (errs.length > 0) return;
        setBusy(true);
        try {
          await onSave(data);
          setSaved(true);
        } catch (err) {
          setErrors([
            err instanceof ApiError && err.status === 400
              ? t('שגיאת ולידציה — בדקו את השדות.')
              : t('שמירה נכשלה.'),
          ]);
        } finally {
          setBusy(false);
        }
      }}
    >
      {fields.map((f) => (
        <div key={f.name}>
          {f.type !== 'boolean' && (
            <label className="block text-[13px] font-black text-black mb-1.5">
              {t(f.label)}
              {f.required && <span className="text-[#B8890A]"> *</span>}
            </label>
          )}
          <FieldInput field={f} value={values[f.name]} onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))} />
          {f.hint && f.type !== 'json' && (
            <div className="text-black/45 text-[12px] mt-1">{t(f.hint)}</div>
          )}
        </div>
      ))}
      {errors.length > 0 && (
        <div className="text-red-600 text-[13px] space-y-1">
          {errors.map((e) => (
            <div key={e}>{e.startsWith('שדה חובה: ') ? `${t('שדה חובה')}: ${t(e.slice(11))}` : t(e)}</div>
          ))}
        </div>
      )}
      <div className="flex gap-2 pt-2 border-t border-black/10">
        <button type="submit" className={btnCls} disabled={busy}>
          {busy ? t('שומר…') : t('שמירה')}
        </button>
        <button type="button" className={btnGhostCls} onClick={onCancel}>
          {t('חזרה')}
        </button>
        {onDelete && (
          <button
            type="button"
            className="mr-auto px-3 py-1.5 border border-red-300 text-red-600 text-[12px] font-bold hover:bg-red-50 cursor-pointer"
            onClick={onDelete}
          >
            {t('מחיקה')}
          </button>
        )}
        {saved && <span className="text-green-700 text-[13px] self-center">{t('נשמר.')}</span>}
      </div>
    </form>
  );
}

function SingletonPanel({ name, title, fields }: { name: string; title: string; fields: Field[] }) {
  const t = useT();
  const [initial, setInitial] = useState<FormValues | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setInitial(null);
    adminApi
      .getSingleton(name)
      .then((r) => setInitial(r as FormValues))
      .catch(() => setError(t('טעינה נכשלה')));
  }, [name]);

  if (error) return <div className="text-red-600">{error}</div>;
  if (!initial) return <div className="text-black/40 text-[13px]">{t('טוען…')}</div>;
  return (
    <div>
      <h2 className="text-[20px] font-black text-black mb-5">{t(title)}</h2>
      <EntityForm
        fields={fields}
        initial={initial}
        onCancel={() => window.history.back()}
        onSave={async (data) => {
          await adminApi.putSingleton(name, data);
        }}
      />
    </div>
  );
}

const LEAD_STATUSES = ['new', 'contacted', 'inProgress', 'closed'] as const;

function LeadsPanel() {
  const t = useT();
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const reload = useCallback(async () => setRows(await adminApi.leads()), []);
  useEffect(() => {
    reload().catch(() => undefined);
  }, [reload]);

  return (
    <div>
      <h2 className="text-[20px] font-black text-black mb-5">{t('פניות (Leads)')}</h2>
      <div className="border border-black/10 divide-y divide-black/10 bg-white">
        {rows.map((r) => (
          <div key={String(r.id)} className="px-4 py-3 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2">
            <div>
              <div className="font-bold text-[14px] text-black">
                {String(r.name)} {r.company ? `— ${String(r.company)}` : ''}
              </div>
              <div className="text-[13px] text-black/60" dir="ltr">
                {String(r.phone)} · {String(r.email)}
              </div>
              <div className="text-[13px] text-black/60 mt-1">
                {String(r.projectType)}
                {r.message ? ` — ${String(r.message)}` : ''}
              </div>
              {typeof r.attachment === 'string' && r.attachment && (
                <a
                  className="text-[12px] text-[#B8890A] underline"
                  href={`${import.meta.env.BASE_URL}api/admin/leads/${String(r.id)}/attachment`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('קובץ מצורף')}
                </a>
              )}
            </div>
            <div className="flex items-start gap-1">
              {LEAD_STATUSES.map((s) => (
                <button
                  key={s}
                  className={`text-[11px] font-mono px-2 py-1 border cursor-pointer ${
                    r.status === s ? 'bg-[#0A0A0A] text-white border-black' : 'border-black/20 text-black/50'
                  }`}
                  onClick={async () => {
                    await adminApi.leadStatus(Number(r.id), s);
                    await reload();
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
        {rows.length === 0 && <div className="px-4 py-6 text-black/40 text-[13px]">{t('אין פניות.')}</div>}
      </div>
    </div>
  );
}

function AdminInner() {
  const t = useT();
  const { lang, setLang } = useAdminLang();
  const [auth, setAuth] = useState<boolean | null>(null);
  const [active, setActive] = useState('singleton:hero');

  useEffect(() => {
    adminApi
      .me()
      .then((r) => setAuth(r.authenticated))
      .catch(() => setAuth(false));
  }, []);

  if (auth === null) return <div className="min-h-screen bg-[#0A0A0A]" />;
  if (!auth) return <Login onSuccess={() => setAuth(true)} />;

  let panel: React.ReactNode = null;
  if (active === 'leads') panel = <LeadsPanel />;
  else if (active.startsWith('col:')) {
    const cfg = collections.find((c) => c.key === active.slice(4));
    if (cfg) panel = <CollectionPanel key={cfg.key} config={cfg} />;
  } else if (active.startsWith('singleton:')) {
    const cfg = singletons.find((s) => s.key === active.slice(10));
    if (cfg) panel = <SingletonPanel key={cfg.key} name={cfg.key} title={cfg.title} fields={cfg.fields} />;
  } else if (active.startsWith('settings:')) {
    const cfg = settingsGroups.find((g) => g.key === active.slice(9));
    if (cfg) panel = <SingletonPanel key={cfg.key} name="settings" title={cfg.title} fields={cfg.fields} />;
  }

  return (
    <div className="min-h-screen bg-[#F5F5F3] flex" dir="rtl">
      {/* Sidebar */}
      <aside className="w-60 flex-none bg-[#0A0A0A] text-white min-h-screen p-5">
        <div className="font-mono text-[11px] tracking-[0.25em] text-[#F5B400] mb-8">DAVIDOV — ADMIN</div>
        {NAV.map((group) => (
          <div key={group.title} className="mb-6">
            <div className="font-mono text-[10px] tracking-[0.25em] text-white/30 mb-2">{group.title}</div>
            {group.items.map((item) => (
              <button
                key={item.id}
                className={`block w-full text-right text-[13px] py-1.5 px-2 cursor-pointer transition-colors ${
                  active === item.id ? 'bg-white/10 text-[#F5B400] font-bold' : 'text-white/70 hover:text-white'
                }`}
                onClick={() => setActive(item.id)}
              >
                {t(item.label)}
              </button>
            ))}
          </div>
        ))}
        <div className="pt-4 border-t border-white/10 space-y-2">
          <div className="flex gap-1 mb-1">
            {(['he', 'ru'] as const).map((l) => (
              <button
                key={l}
                className={`text-[11px] font-mono px-2 py-1 border cursor-pointer ${
                  lang === l ? 'border-[#F5B400] text-[#F5B400]' : 'border-white/20 text-white/50 hover:text-white'
                }`}
                onClick={() => setLang(l)}
              >
                {l === 'he' ? 'עברית' : 'РУС'}
              </button>
            ))}
          </div>
          <a href={import.meta.env.BASE_URL} className="block text-[12px] text-white/50 hover:text-white">
            {t('← לאתר')}
          </a>
          <button
            className="text-[12px] text-white/50 hover:text-white cursor-pointer"
            onClick={async () => {
              await adminApi.logout();
              setAuth(false);
            }}
          >
            {t('יציאה')}
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6 lg:p-10 max-w-4xl">{panel}</main>
    </div>
  );
}

export default function AdminApp() {
  return (
    <AdminLangProvider>
      <AdminInner />
    </AdminLangProvider>
  );
}
