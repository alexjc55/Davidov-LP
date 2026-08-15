--
-- PostgreSQL database dump
--

\restrict oHCPr5t3hEcftl9GgccgTch08GixgXXkxYCARw2eiIzXTP1We4eWPpYloRlTkyr

-- Dumped from database version 16.10
-- Dumped by pg_dump version 16.10

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: advantages; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.advantages (
    id integer NOT NULL,
    number text,
    title text NOT NULL,
    intro text NOT NULL,
    paragraphs jsonb DEFAULT '[]'::jsonb NOT NULL,
    bullets jsonb DEFAULT '[]'::jsonb NOT NULL,
    closing text,
    "order" integer DEFAULT 0 NOT NULL,
    published boolean DEFAULT true NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);


--
-- Name: advantages_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.advantages_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: advantages_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.advantages_id_seq OWNED BY public.advantages.id;


--
-- Name: capabilities; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.capabilities (
    id integer NOT NULL,
    title text NOT NULL,
    label_en text NOT NULL,
    short_description text NOT NULL,
    image text,
    "order" integer DEFAULT 0 NOT NULL,
    published boolean DEFAULT true NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);


--
-- Name: capabilities_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.capabilities_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: capabilities_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.capabilities_id_seq OWNED BY public.capabilities.id;


--
-- Name: capability_stats; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.capability_stats (
    id integer NOT NULL,
    number text NOT NULL,
    title text NOT NULL,
    description text NOT NULL,
    short_label text,
    "order" integer DEFAULT 0 NOT NULL,
    published boolean DEFAULT true NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);


--
-- Name: capability_stats_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.capability_stats_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: capability_stats_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.capability_stats_id_seq OWNED BY public.capability_stats.id;


--
-- Name: core_domains; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.core_domains (
    id integer NOT NULL,
    title text NOT NULL,
    subtitle text,
    description text NOT NULL,
    emphasis text,
    image text,
    accent_label text NOT NULL,
    statistics jsonb DEFAULT '[]'::jsonb NOT NULL,
    "order" integer DEFAULT 0 NOT NULL,
    published boolean DEFAULT true NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);


--
-- Name: core_domains_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.core_domains_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: core_domains_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.core_domains_id_seq OWNED BY public.core_domains.id;


--
-- Name: hero_content; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.hero_content (
    id integer NOT NULL,
    headline text NOT NULL,
    subheadline text NOT NULL,
    primary_cta_label text NOT NULL,
    secondary_cta_label text NOT NULL,
    project_badge text,
    status_indicators jsonb DEFAULT '[]'::jsonb NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    eyebrow text,
    primary_cta_link text,
    secondary_cta_link text,
    background_image text,
    published boolean DEFAULT true NOT NULL,
    slide_images jsonb DEFAULT '[]'::jsonb NOT NULL
);


--
-- Name: hero_content_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.hero_content_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: hero_content_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.hero_content_id_seq OWNED BY public.hero_content.id;


--
-- Name: lead_project_types; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.lead_project_types (
    id integer NOT NULL,
    label text NOT NULL,
    "order" integer DEFAULT 0 NOT NULL,
    published boolean DEFAULT true NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);


--
-- Name: lead_project_types_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.lead_project_types_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: lead_project_types_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.lead_project_types_id_seq OWNED BY public.lead_project_types.id;


--
-- Name: leads; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.leads (
    id integer NOT NULL,
    name text NOT NULL,
    company text,
    phone text NOT NULL,
    email text NOT NULL,
    project_type text NOT NULL,
    message text,
    attachment text,
    status text DEFAULT 'new'::text NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


--
-- Name: leads_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.leads_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: leads_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.leads_id_seq OWNED BY public.leads.id;


--
-- Name: lifecycle_steps; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.lifecycle_steps (
    id integer NOT NULL,
    key text NOT NULL,
    label_he text NOT NULL,
    label_en text NOT NULL,
    "order" integer NOT NULL,
    description text,
    is_visible boolean DEFAULT true NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    paragraphs jsonb DEFAULT '[]'::jsonb NOT NULL,
    bullets jsonb DEFAULT '[]'::jsonb NOT NULL,
    closing text
);


--
-- Name: lifecycle_steps_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.lifecycle_steps_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: lifecycle_steps_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.lifecycle_steps_id_seq OWNED BY public.lifecycle_steps.id;


--
-- Name: positioning_content; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.positioning_content (
    id integer NOT NULL,
    headline text NOT NULL,
    subheadline text NOT NULL,
    tagline text NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    description text,
    image text,
    cta_label text,
    cta_link text
);


--
-- Name: positioning_content_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.positioning_content_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: positioning_content_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.positioning_content_id_seq OWNED BY public.positioning_content.id;


--
-- Name: product_journey_stages; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.product_journey_stages (
    id integer NOT NULL,
    project_id integer,
    stage text NOT NULL,
    title text NOT NULL,
    description text NOT NULL,
    image text,
    technical_file text,
    "order" integer DEFAULT 0 NOT NULL,
    published boolean DEFAULT true NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);


--
-- Name: product_journey_stages_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.product_journey_stages_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: product_journey_stages_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.product_journey_stages_id_seq OWNED BY public.product_journey_stages.id;


--
-- Name: projects; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.projects (
    id integer NOT NULL,
    title text NOT NULL,
    slug text NOT NULL,
    category text NOT NULL,
    location text,
    short_description text,
    description text,
    cover_image text,
    gallery jsonb DEFAULT '[]'::jsonb NOT NULL,
    technical_drawings jsonb DEFAULT '[]'::jsonb NOT NULL,
    year integer,
    project_type text,
    services jsonb DEFAULT '[]'::jsonb NOT NULL,
    planning text,
    production text,
    logistics text,
    installation text,
    scope text,
    "order" integer DEFAULT 0 NOT NULL,
    published boolean DEFAULT false NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    featured boolean DEFAULT false NOT NULL,
    drawings_first boolean DEFAULT false NOT NULL
);


--
-- Name: projects_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.projects_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: projects_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.projects_id_seq OWNED BY public.projects.id;


--
-- Name: site_settings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.site_settings (
    id integer NOT NULL,
    company_name text NOT NULL,
    company_tagline text NOT NULL,
    phone text NOT NULL,
    email text NOT NULL,
    address text,
    logo_url text,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    whatsapp text,
    working_hours text,
    footer_description text,
    copyright_text text,
    social_links jsonb DEFAULT '[]'::jsonb NOT NULL,
    show_privacy_policy boolean DEFAULT false NOT NULL,
    show_terms boolean DEFAULT false NOT NULL,
    show_social_links boolean DEFAULT false NOT NULL,
    preloader_label text,
    cta_headline text,
    cta_description text,
    cta_button_text text,
    cta_success_message text,
    cta_background_image text,
    seo_title text,
    seo_description text,
    seo_og_image text,
    seo_site_url text,
    seo_keywords text,
    ga_measurement_id text,
    fb_pixel_id text,
    head_scripts text,
    lead_webhook_enabled boolean DEFAULT false NOT NULL,
    lead_webhook_url text
);


--
-- Name: site_settings_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.site_settings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: site_settings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.site_settings_id_seq OWNED BY public.site_settings.id;


--
-- Name: advantages id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.advantages ALTER COLUMN id SET DEFAULT nextval('public.advantages_id_seq'::regclass);


--
-- Name: capabilities id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.capabilities ALTER COLUMN id SET DEFAULT nextval('public.capabilities_id_seq'::regclass);


--
-- Name: capability_stats id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.capability_stats ALTER COLUMN id SET DEFAULT nextval('public.capability_stats_id_seq'::regclass);


--
-- Name: core_domains id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.core_domains ALTER COLUMN id SET DEFAULT nextval('public.core_domains_id_seq'::regclass);


--
-- Name: hero_content id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.hero_content ALTER COLUMN id SET DEFAULT nextval('public.hero_content_id_seq'::regclass);


--
-- Name: lead_project_types id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lead_project_types ALTER COLUMN id SET DEFAULT nextval('public.lead_project_types_id_seq'::regclass);


--
-- Name: leads id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.leads ALTER COLUMN id SET DEFAULT nextval('public.leads_id_seq'::regclass);


--
-- Name: lifecycle_steps id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lifecycle_steps ALTER COLUMN id SET DEFAULT nextval('public.lifecycle_steps_id_seq'::regclass);


--
-- Name: positioning_content id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.positioning_content ALTER COLUMN id SET DEFAULT nextval('public.positioning_content_id_seq'::regclass);


--
-- Name: product_journey_stages id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.product_journey_stages ALTER COLUMN id SET DEFAULT nextval('public.product_journey_stages_id_seq'::regclass);


--
-- Name: projects id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.projects ALTER COLUMN id SET DEFAULT nextval('public.projects_id_seq'::regclass);


--
-- Name: site_settings id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.site_settings ALTER COLUMN id SET DEFAULT nextval('public.site_settings_id_seq'::regclass);


--
-- Data for Name: advantages; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.advantages (id, number, title, intro, paragraphs, bullets, closing, "order", published, updated_at) FROM stdin;
1	01	ליווי אישי לכל פרויקט	מנהל פרויקט אישי מלווה כל פרויקט מהמדידה הראשונה ועד המסירה.	["בכל פרויקט מוצמד מנהל פרויקט אישי, המלווה אותו בכל שלבי העבודה — מהמדידה הראשונה ואישור הפתרונות הטכניים ועד להתקנה ולחתימה על פרוטוקול מסירת העבודה."]	[]	מנהל פרויקט אחד אחראי על התהליך ומלווה את הלקוח לאורך כל הדרך.	1	t	2026-08-15 00:21:48.329717
2	02	ייעוץ הנדסי לכל מוצר	כל מוצר מתוכנן באופן אישי בליווי טכנולוג/מהנדס החברה.	["כל מוצר מתוכנן באופן אישי בהתאם לדרישות הפרויקט.", "האדריכל והלקוח מקבלים ייעוץ מקצועי מטכנולוג/מהנדס החברה, המסייע בבחירת הפתרון הטכני המתאים ביותר בהתאם ל:"]	["התכנון האדריכלי", "מיקום ההתקנה", "דרישות הבטיחות", "תקני הבנייה", "המאפיינים הקונסטרוקטיביים של המבנה"]	המטרה היא למצוא מראש את הפתרון הנכון מבחינה הנדסית ומעשית, ולא רק לייצר את המוצר.	2	t	2026-08-15 00:21:48.329717
3	03	תכנון מקצועי בתלת־ממד	לכל מוצר מפותחים שרטוטים מפורטים בתלת־ממד, המאושרים לפני הייצור.	["לכל מוצר מפותחים שרטוטים מפורטים בתלת־ממד. לפני העברת המוצר לייצור, השרטוטים נשלחים לאדריכל לאישור.", "כך ניתן לבדוק מראש:"]	["את המראה הסופי", "את הפתרון הקונסטרוקטיבי", "את המידות", "את נקודות החיבור והעיגון", "את ההתאמה לקונספט האדריכלי של הפרויקט"]	הייצור מתחיל רק לאחר שהפתרון תוכנן ואושר.	3	t	2026-08-15 00:21:48.329717
4	04	כושר ייצור גמיש	רשת מפעלי ייצור מתמחים הפועלים בסטנדרט אחיד.	["לביצוע הפרויקטים החברה עובדת עם רשת מפעלי ייצור מתמחים, הפועלים בהתאם לסטנדרטים אחידים של DAVIDOV & CO LTD.", "כל המוצרים מיוצרים בהתאם לשרטוטי התלת־ממד ולמסמכי העבודה שאושרו.", "מודל הייצור הזה מאפשר:"]	["לבצע מספר רב של פרויקטים במקביל", "להעביר הזמנות לייצור במהירות וללא תורים", "לעמוד בזמני האספקה שסוכמו", "לשמור על רמת איכות אחידה ללא קשר להיקף העבודה", "לשמור על עתודת כושר ייצור גם בתקופות עומס"]	\N	4	t	2026-08-15 00:21:48.329717
5	05	צביעה בתנור מוסמכת של Epokol	צביעה תעשייתית במפעל Epokol עם אחריות של 15 שנים על הציפוי.	["כל מעקות המרפסות עוברים צביעה בתנור במפעל המתמחה Epokol, מהמפעלים המובילים בישראל בתחום הצביעה התעשייתית של קונסטרוקציות מתכת.", "הצביעה מתבצעת:"]	["בטכנולוגיה תעשייתית ובהתאם לכל שלבי התהליך", "עם תעודת איכות רשמית של מפעל Epokol", "עם אחריות של 15 שנים על הציפוי", "עם עמידות גבוהה בפני קרינת UV", "בפני תנאי מזג אוויר", "בפני לחות וקורוזיה", "בהתאם לדרישות השימוש במעקות מתכת בתנאי האקלים בישראל"]	התוצאה: ציפוי עמיד לאורך זמן, איכות יציבה וביטחון נוסף עבור הלקוח.	5	t	2026-08-15 00:21:48.329717
6	06	מערך לוגיסטיקה עצמאי	מערך לוגיסטי עצמאי המאפשר אספקה בזמן לאתרי בנייה באזור גוש דן.	["לחברה מערך לוגיסטי עצמאי המאפשר אספקה בזמן לאתרי בנייה באזור גוש דן.", "המערך כולל:"]	["מנהל/מתאם לוגיסטיקה האחראי על תיאום האספקות", "משאית בבעלות החברה", "שותפים קבועים עם משאיות המצוידות במנופי זרוע להובלה ופריקה של קונסטרוקציות מתכת גדולות"]	החברה יכולה לתכנן בעצמה את לוחות האספקה, להגיב במהירות לשינויים באתר ולספק את המוצרים במועד שסוכם.	6	t	2026-08-15 00:21:48.329717
7	07	ליווי התקנה מקצועי	צוותי התקנה המתמחים בקונסטרוקציות מתכת בבנייה רוויה.	["ב-DAVIDOV & CO LTD פועלים צוותי התקנה מקצועיים המתמחים בהתקנת קונסטרוקציות מתכת בפרויקטים למגורים בבנייה רוויה.", "הצוותים מאפשרים:"]	["לבצע התקנות במספר אתרי בנייה במקביל", "לעמוד בלוחות הזמנים שסוכמו", "להעביר משאבים בין פרויקטים בהתאם לצורך", "לשמור על סטנדרט התקנה אחיד", "לא להיות תלויים בקבלני משנה מזדמנים"]	\N	7	t	2026-08-15 00:21:48.329717
8	08	בקרת איכות ומסירת הפרויקט	קבלה משותפת של העבודה וחתימה על פרוטוקול מסירה מסודר.	["לאחר סיום עבודות ההתקנה, מנהל הפרויקט מבצע קבלה משותפת של העבודה יחד עם נציג הלקוח.", "במסגרת הקבלה נבדקים:"]	["התאמת העבודה לשרטוטים שאושרו", "איכות ההתקנה", "אמינות נקודות העיגון", "גיאומטריה ודיוק ההתקנה", "איכות הצביעה בתנור", "המראה האסתטי של המוצר המוגמר", "שלמות העבודה והציוד"]	לאחר השלמת הבדיקה בהצלחה, מנהל הפרויקט והלקוח חותמים על פרוטוקול מסירת העבודה. הפרויקט נמסר רק לאחר בדיקה מלאה.	8	t	2026-08-15 00:21:48.329717
9	09	מערכת CRM & ERP עצמאית לניהול פרויקטים	מערכת אינטגרטיבית המאגדת את כל שלבי הפרויקט — מהפנייה ועד המסירה.	["DAVIDOV & CO LTD משתמשת במערכת CRM & ERP אינטגרטיבית עצמאית המאגדת את כל שלבי הפרויקט — מהפנייה הראשונה של הלקוח ועד לחתימה על פרוטוקול המסירה.", "המערכת מאפשרת:"]	["לעקוב אחר ביצוע ההזמנה בזמן אמת", "לראות את סטטוס הפרויקט בכל שלב", "לקבל מידע עדכני על הייצור, הלוגיסטיקה וההתקנה", "להגיב במהירות לשינויים ולבקשות הלקוח", "לשמור היסטוריה מלאה של כל פרויקט"]	המערכת מאפשרת לצוות החברה לספק ללקוח בתוך דקות מידע עדכני על סטטוס ההזמנה. תהליך עבודה שקוף, מסודר ומבוקר דיגיטלית.	9	t	2026-08-15 00:21:48.329717
10	10	אחריות מלאה כלפי הלקוח	אחריות משפטית, חומרית ומקצועית מלאה לאיכות העבודה ולעמידה בהתחייבויות.	["DAVIDOV & CO LTD פועלת בהתאם לחוקי מדינת ישראל ונושאת באחריות משפטית, חומרית ומקצועית מלאה לאיכות העבודה, למוצרים המסופקים ולעמידה בהתחייבויות החוזיות.", "החברה מתחייבת ל:"]	["ביצוע העבודה בהתאם למסמכי התכנון שאושרו", "התאמת המוצרים לדרישות תקני הבנייה והתקנים בישראל", "שימוש בחומרים ובטכנולוגיות מוסמכים", "עמידה בהתחייבויות האחריות", "טיפול מהיר בליקויים במסגרת האחריות"]	כל פרויקט מלווה על ידי מנהל אחראי עד להשלמת העבודה המלאה ולחתימה על פרוטוקול המסירה. אחריות אישית, מקצועית ושקיפות עד לתוצאה הסופית.	10	t	2026-08-15 00:21:48.329717
\.


--
-- Data for Name: capabilities; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.capabilities (id, title, label_en, short_description, image, "order", published, updated_at) FROM stdin;
1	הנדסה מקיפה	ENGINEERING	תכנון הנדסי מתקדם וניהול תהליכים מתחילת הפרויקט ועד סופו	/images/cap-engineering.jpg	1	t	2026-08-15 06:04:55.626
2	תכנון קונסטרוקטיבי	DESIGN	תכנון מדויק מהשלד ועד הפרט הקטן ביותר	/images/cap-design.jpg	2	t	2026-08-15 06:04:55.63
3	ייצור מתקדם	FABRICATION	ייצור במתקנים מתקדמים ברמת גימור גבוהה	/images/cap-fabrication.jpg	3	t	2026-08-15 06:04:55.633
4	לוגיסטיקה חכמה	LOGISTICS	שילוח והובלה בזמן וביעילות מרבית	/images/cap-logistics.jpg	4	t	2026-08-15 06:04:55.636
5	בקרת איכות	QUALITY	בדיקות קפדניות בכל שלב לעמידה בתקנים מחמירים	/images/cap-quality.jpg	5	t	2026-08-15 06:04:55.639
6	מסירה לשטח	DELIVERY	אספקה מדויקת ובזמן לשטח הפרויקט	/images/cap-delivery.jpg	6	t	2026-08-15 06:04:55.643
7	התקנה בטוחה	INSTALLATION	התקנה מקצועית לפי הסטנדרטים הגבוהים ביותר	/images/cap-installation.jpg	7	t	2026-08-15 06:04:55.646
8	ניהול פרויקטים	MANAGEMENT	ליווי אישי וניהול מלא מהתכנון ועד הסיום	/images/cap-management.jpg	8	t	2026-08-15 06:04:55.649
\.


--
-- Data for Name: capability_stats; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.capability_stats (id, number, title, description, short_label, "order", published, updated_at) FROM stdin;
1	5	מתכננים מקצועיים	החברה מעסיקה 5 מתכננים מקצועיים העובדים עם SOLIDWORKS ו-AutoCAD ומפתחים תכניות עבודה ומודלים תלת־ממדיים לצורך אישור וייצור.	תכנון ב-SOLIDWORKS וב-AutoCAD	1	t	2026-08-14 23:28:27.405891
2	4	מפעלי ייצור מתמחים	DAVIDOV & CO LTD עובדת עם רשת של 4 מפעלי ייצור מתמחים — יכולת המאפשרת לנהל מספר רב של פרויקטים במקביל ולהתאים את כושר הייצור לעומס וללוחות הזמנים.	כושר ייצור לפרויקטים במקביל	2	t	2026-08-14 23:28:27.454742
3	6	צוותי התקנה מקצועיים	החברה מפעילה 6 צוותי התקנה מקצועיים — ביצוע עבודות במספר אתרי בנייה במקביל וניהול משאבי ההתקנה בהתאם ללוחות הזמנים של הפרויקטים.	ביצוע במספר אתרים במקביל	3	t	2026-08-14 23:28:27.506989
4	15	שנות אחריות על הציפוי	למעקות המרפסות, העוברים תהליך צביעה בתנור במפעל Epokol, ניתנת אחריות של 15 שנים על הציפוי.	צביעה בתנור באמצעות Epokol	4	t	2026-08-14 23:28:27.5103
\.


--
-- Data for Name: core_domains; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.core_domains (id, title, subtitle, description, emphasis, image, accent_label, statistics, "order", published, updated_at) FROM stdin;
3	לוגיסטיקה, התקנה ומסירה	\N	החברה מנהלת את שרשרת הביצוע עד להשלמת העבודה באתר. המערך כולל לוגיסטיקה, אספקה לאתר, 6 צוותי התקנה מקצועיים וקבלת העבודה יחד עם הלקוח.	הפרויקט אינו מסתיים בייצור המוצר — DAVIDOV & CO LTD אחראית על המשך התהליך עד להתקנה ולמסירת העבודה.	/images/core/execution-15.jpg	EXECUTION	[{"label": "צוותי התקנה מקצועיים", "value": "6"}, {"label": "לוגיסטיקה ואספקה", "value": ""}, {"label": "התקנה", "value": ""}, {"label": "בקרת מסירה", "value": ""}]	3	t	2026-08-14 22:06:10.399121
2	ייצור ובקרת איכות	\N	לאחר אישור התכנון, המוצרים עוברים לייצור בהתאם לשרטוטים ולמסמכי העבודה המאושרים. DAVIDOV & CO LTD עובדת עם 4 מפעלי ייצור מתמחים, המאפשרים לנהל מספר רב של פרויקטים במקביל ולשמור על זמני ביצוע ואספקה.	לפני המשך התהליך מתבצעת בקרת איכות של המוצר.	/images/core/fabrication-4.jpg	FABRICATION	[{"label": "מפעלי ייצור מתמחים", "value": "4"}, {"label": "ייצור לפי שרטוטים", "value": ""}, {"label": "בקרת איכות", "value": ""}, {"label": "צביעה והכנה לאספקה", "value": ""}]	2	t	2026-08-14 22:06:10.395539
1	הנדסה ותכנון	\N	תכנון מקצועי של הפרויקט, החל מהמדידות והייעוץ ההנדסי ועד לשרטוטים מפורטים ולמודלים בתלת־ממד. העבודה כוללת התאמה למבנה, לדרישות הפרויקט, לתכנון האדריכלי ולדרישות הבטיחות.	הייצור מתחיל רק לאחר שהפתרון תוכנן, נבדק ואושר.	/images/core/engineering-3_2.jpg	ENGINEERING	[{"label": "מתכננים מקצועיים", "value": "5"}, {"label": "מודלים בתלת־ממד", "value": "3D"}, {"label": "", "value": "AutoCAD"}, {"label": "", "value": "SOLIDWORKS"}]	1	t	2026-08-15 09:31:51.717
\.


--
-- Data for Name: hero_content; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.hero_content (id, headline, subheadline, primary_cta_label, secondary_cta_label, project_badge, status_indicators, updated_at, eyebrow, primary_cta_link, secondary_cta_link, background_image, published, slide_images) FROM stdin;
1	הנדסה. ייצור. ניהול.	הכול תחת קורת גג אחת.	בואו נדבר על הפרויקט	הכירו את שיטת העבודה שלנו	PROJECT 0248	[{"stage": "ENGINEERING", "status": "APPROVED", "isActive": false}, {"stage": "PRODUCTION", "status": "IN PROGRESS", "isActive": true}, {"stage": "INSTALLATION", "status": "SCHEDULED", "isActive": false}]	2026-08-15 09:20:10.719	\N	\N	\N	\N	t	["/photos/IMG_0003_1786734296539.JPG", "/photos/IMG_0138_1786734296539.JPG", "/photos/IMG_0175_1786734296539.JPG", "/photos/IMG_0054_1786734296539.JPG"]
\.


--
-- Data for Name: lead_project_types; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.lead_project_types (id, label, "order", published, updated_at) FROM stdin;
1	קונסטרוקציות מתכת	1	t	2026-08-14 23:35:19.959811
2	מעקות	2	t	2026-08-14 23:35:19.965868
3	מדרגות	3	t	2026-08-14 23:35:19.969288
4	קונסטרוקציות קלות	4	t	2026-08-14 23:35:19.972907
5	פרויקט מגורים	5	t	2026-08-14 23:35:19.975356
6	פרויקט מסחרי	6	t	2026-08-14 23:35:19.977826
7	פרויקט תעשייתי	7	t	2026-08-14 23:35:19.98037
8	אחר	8	t	2026-08-14 23:35:19.983512
\.


--
-- Data for Name: leads; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.leads (id, name, company, phone, email, project_type, message, attachment, status, created_at) FROM stdin;
\.


--
-- Data for Name: lifecycle_steps; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.lifecycle_steps (id, key, label_he, label_en, "order", description, is_visible, updated_at, paragraphs, bullets, closing) FROM stdin;
1	crm	ניהול פרויקט	PROJECT MANAGEMENT	1	ניהול קשרי לקוחות וקבלת הפרויקט	t	2026-08-15 00:21:48.335	["כל פרויקט מקבל מנהל פרויקט אישי המלווה את הלקוח לאורך כל הדרך.", "מנהל הפרויקט מרכז את התהליך מול הלקוח, האדריכל, צוות המדידות, המחלקה ההנדסית, הייצור, הלוגיסטיקה וההתקנה."]	[]	גורם אחראי אחד שמכיר את הפרויקט ויכול לספק תמונת מצב עדכנית בכל שלב.
2	ai	מדידות	MEASUREMENTS	2	ניתוח אוטומטי ואופטימיזציה	t	2026-08-15 00:21:48.34	["המדידות מבוצעות על ידי אנשי מקצוע העובדים עם החברה.", "הנתונים שנאספים באתר משמשים כבסיס לתכנון ההנדסי ולייצור.", "במקרים מורכבים ניתן לבצע בחינה טכנית של הפתרון באתר עצמו."]	[]	\N
3	project_management	ייעוץ הנדסי	ENGINEERING CONSULTING	3	תכנון לוחות זמנים ומשאבים	t	2026-08-15 00:21:48.344	["לפני תחילת הייצור נבחן הפתרון מבחינה מקצועית.", "הצוות הטכנולוגי מסייע בהתאמת הפתרון לדרישות הפרויקט, לתכנון האדריכלי, למיקום ההתקנה ולדרישות הבטיחות."]	[]	לפתור בעיות טכניות בשלב התכנון ולא באתר בזמן ההתקנה.
4	measurements	תכנון קונסטרוקטיבי	STRUCTURAL DESIGN	4	מדידות שטח מדויקות	t	2026-08-15 00:21:48.347	["הפרויקט מתורגם לפתרון קונסטרוקטיבי מפורט. נבחנים:"]	["מידות", "גיאומטריה", "חיבורים", "נקודות עיגון", "אלמנטים קונסטרוקטיביים", "התאמה למבנה"]	העבודה מתבצעת באמצעות כלים מקצועיים לתכנון הנדסי.
5	engineering	תכנון 3D	3D DESIGN	5	תכנון הנדסי מקצועי	t	2026-08-15 00:21:48.35	["כל מוצר עובר תכנון מפורט בתלת־ממד לפני העברתו לייצור.", "המודל מאפשר לבדוק מראש את המידות, הגיאומטריה, החיבורים ונקודות העיגון.", "במידת הצורך החומר מוצג לאדריכל/לקוח לצורך אישור."]	[]	לא מייצרים לפני שהפתרון ברור.
6	3d	ייצור	PRODUCTION	6	מודלים תלת-ממדיים ב-SolidWorks	t	2026-08-15 00:21:48.355	["לאחר אישור התכנון, ההזמנה מועברת לייצור.", "DAVIDOV & CO LTD עובדת עם רשת של 4 מפעלי ייצור מתמחים. המודל מאפשר לנהל מספר פרויקטים במקביל ולשמור על זמני ייצור ואספקה.", "כל מוצר מיוצר בהתאם למסמכי העבודה ולשרטוטים שאושרו."]	[]	\N
7	production	בקרת איכות	QUALITY CONTROL	7	ייצור מתכת בסטנדרטים גבוהים	t	2026-08-15 00:21:48.358	["לפני העברת המוצר לשלב הבא מתבצעת בקרת איכות. נבדקים בין היתר:"]	["התאמה לשרטוטים", "מידות", "גיאומטריה", "איכות החיבורים", "איכות העבודה", "איכות הציפוי"]	לזהות ולפתור בעיות לפני שהמוצר מגיע לאתר.
8	quality_control	לוגיסטיקה	LOGISTICS	8	בדיקות ובקרת איכות	t	2026-08-15 00:21:48.361	["החברה מנהלת את הלוגיסטיקה והאספקה לאתר.", "מערך הלוגיסטיקה כולל משאית של החברה ושותפים קבועים עם משאיות המצוידות במנופי זרוע.", "ההובלה מתוכננת בהתאם לתנאי האתר וללוח הזמנים של הפרויקט."]	[]	\N
9	logistics	אספקה	DELIVERY	9	תיאום לוגיסטי ומשלוח	t	2026-08-15 00:21:48.365	["המוצרים מגיעים לאתר בהתאם לתוכנית האספקה.", "תיאום האספקה נעשה מול מנהל הפרויקט והגורמים באתר."]	[]	להביא את המוצר הנכון, בזמן הנכון ובתנאים המתאימים להתקנה.
10	installation	התקנה	INSTALLATION	10	התקנה מקצועית באתר	t	2026-08-15 00:21:48.369	["ההתקנה מתבצעת על ידי צוותי ההתקנה המקצועיים של החברה.", "DAVIDOV & CO LTD מפעילה 6 צוותי התקנה מקצועיים.", "היכולת להפעיל מספר צוותים מאפשרת לבצע התקנות במספר אתרים במקביל ולנהל את משאבי ההתקנה בהתאם ללוחות הזמנים."]	[]	\N
11	delivery	מסירה	HANDOVER	11	מסירת הפרויקט ואישור הלקוח	t	2026-08-15 00:21:48.373	["לאחר השלמת ההתקנה מתבצעת קבלה של העבודה.", "מנהל הפרויקט ונציג הלקוח בודקים את העבודה ומוודאים התאמה לדרישות ולתכנון שאושר.", "לאחר השלמת הבדיקה נחתם פרוטוקול מסירת העבודה."]	[]	זהו השלב שבו האחריות עוברת לתוצאה הסופית שהלקוח אישר.
\.


--
-- Data for Name: positioning_content; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.positioning_content (id, headline, subheadline, tagline, updated_at, description, image, cta_label, cta_link) FROM stdin;
1	לא רק ספק מתכת.	שותף הנדסי שמנהל את הפרויקט מקצה לקצה.	מערכת אחת. צוות אחד. אחריות אחת.	2026-08-14 18:43:30.428676	\N	\N	\N	\N
\.


--
-- Data for Name: product_journey_stages; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.product_journey_stages (id, project_id, stage, title, description, image, technical_file, "order", published, updated_at) FROM stdin;
1	\N	drawing	שרטוט הנדסי	לפני הייצור מוגדר המוצר באמצעות שרטוטים מפורטים הכוללים מידות, גיאומטריה, חיבורים ונקודות עיגון. השרטוט משמש בסיס להמשך תהליך התכנון והייצור.	/drawings/previews/drawing-04-1.jpg	/drawings/drawing-04.pdf	1	t	2026-08-14 23:17:20.422254
2	\N	3d	תכנון בתלת־ממד	לאחר הגדרת הדרישות, המוצר מתוכנן בתלת־ממד. המודל מאפשר לבחון מראש את המידות, הגיאומטריה, החיבורים, נקודות העיגון, התאמת המוצר למבנה והמראה הסופי — במטרה לזהות ולפתור בעיות לפני שהמוצר מגיע לייצור.	\N	\N	2	t	2026-08-14 23:17:20.42817
3	\N	production	ייצור	לאחר השלמת התכנון והאישור, המוצר מועבר לייצור בהתאם לשרטוטים ולמסמכי העבודה שאושרו. הייצור מתבצע במסגרת רשת של 4 מפעלי ייצור מתמחים — על בסיס תכנון מדויק, ולא פרשנות בשטח.	/images/cap-fabrication.jpg	\N	3	t	2026-08-14 23:17:20.430911
4	\N	finished	התוצאה	התוצאה הסופית היא מוצר שתוכנן, יוצר והותקן בהתאם לפתרון שאושר.	/images/phase-installation.jpg	\N	4	t	2026-08-14 23:17:20.433104
\.


--
-- Data for Name: projects; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.projects (id, title, slug, category, location, short_description, description, cover_image, gallery, technical_drawings, year, project_type, services, planning, production, logistics, installation, scope, "order", published, updated_at, featured, drawings_first) FROM stdin;
1	פרויקט 01	project-01	מעקות ומדרגות	\N	\N	\N	/images/projects/project-01-1.jpg	["/images/projects/project-01-1.jpg", "/images/projects/project-01-2.jpg", "/images/projects/project-01-3.jpg", "/images/projects/project-01-4.jpg", "/images/projects/project-01-5.jpg", "/images/projects/project-01-6.jpg"]	[{"url": "/drawings/door-dubnow-19.pdf", "type": "pdf", "title": "Door Dubnow 19", "preview": "/drawings/previews/door-dubnow-19-1.jpg"}]	\N	\N	[]	\N	\N	\N	\N	\N	1	t	2026-08-15 08:21:43.597	f	t
2	פרויקט 02	project-02	מעקות ומדרגות	\N	\N	\N	/images/projects/project-02-1.jpg	["/images/projects/project-02-1.jpg", "/images/projects/project-02-2.jpg", "/images/projects/project-02-3.jpg", "/images/projects/project-02-4.jpg", "/images/projects/project-02-5.jpg", "/images/projects/project-02-6.jpg"]	[{"url": "/drawings/faibel-11.pdf", "type": "pdf", "title": "Faibel 11", "preview": "/drawings/previews/faibel-11-1.jpg"}]	\N	\N	[]	\N	\N	\N	\N	\N	2	t	2026-08-15 08:21:43.64	f	t
3	פרויקט 03	project-03	מעקות ומדרגות	\N	\N	\N	/images/projects/project-03-1.jpg	["/images/projects/project-03-1.jpg", "/images/projects/project-03-2.jpg", "/images/projects/project-03-3.jpg", "/images/projects/project-03-4.jpg", "/images/projects/project-03-5.jpg", "/images/projects/project-03-6.jpg"]	[{"url": "/drawings/prah-3-west-side.pdf", "type": "pdf", "title": "Prah 3 — West Side", "preview": "/drawings/previews/prah-3-west-side-1.jpg"}]	\N	\N	[]	\N	\N	\N	\N	\N	3	t	2026-08-15 08:21:43.683	f	t
4	פרויקט 04	project-04	מעקות ומדרגות	\N	\N	\N	/images/projects/project-04-1.jpg	["/images/projects/project-04-1.jpg", "/images/projects/project-04-2.jpg", "/images/projects/project-04-3.jpg", "/images/projects/project-04-4.jpg", "/images/projects/project-04-5.jpg", "/images/projects/project-04-6.jpg"]	[{"url": "/drawings/drawing-04.pdf", "type": "pdf", "title": "Technical Drawing", "preview": "/drawings/previews/drawing-04-1.jpg"}]	\N	\N	[]	\N	\N	\N	\N	\N	4	t	2026-08-15 08:21:43.721	f	t
5	פרויקט 05	project-05	מעקות ומדרגות	\N	\N	\N	/images/projects/project-05-1.jpg	["/images/projects/project-05-1.jpg", "/images/projects/project-05-2.jpg", "/images/projects/project-05-3.jpg", "/images/projects/project-05-4.jpg", "/images/projects/project-05-5.jpg", "/images/projects/project-05-6.jpg"]	[{"url": "/drawings/drawing-05.pdf", "type": "pdf", "title": "Technical Drawing", "preview": "/drawings/previews/drawing-05-1.jpg"}]	\N	\N	[]	\N	\N	\N	\N	\N	5	t	2026-08-15 08:21:43.762	f	t
\.


--
-- Data for Name: site_settings; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.site_settings (id, company_name, company_tagline, phone, email, address, logo_url, updated_at, whatsapp, working_hours, footer_description, copyright_text, social_links, show_privacy_policy, show_terms, show_social_links, preloader_label, cta_headline, cta_description, cta_button_text, cta_success_message, cta_background_image, seo_title, seo_description, seo_og_image, seo_site_url, seo_keywords, ga_measurement_id, fb_pixel_id, head_scripts, lead_webhook_enabled, lead_webhook_url) FROM stdin;
1	DAVIDOV & CO LTD	ENGINEERING METAL PROJECTS	050-8924-601	info@davidov-k.co.il	ישראל	\N	2026-08-15 09:44:52.552	+972508924601	\N	\N	\N	[]	f	f	f	ENGINEERING / FABRICATION / EXECUTION	יש לכם פרויקט?\nבואו נדבר.	שלחו לנו פרטים ראשוניים על הפרויקט.\nהצוות שלנו יבחן את הבקשה ויחזור אליכם להמשך.	שלחו את פרטי הפרויקט	תודה.\nפרטי הפרויקט התקבלו בהצלחה.	\N	DAVIDOV & CO LTD — עבודות מתכת קלה: מעקות, מדרגות ומרפסות	DAVIDOV & CO LTD — חברת הנדסה וייצור עבודות מתכת קלה: מעקות, גרמי מדרגות, מרפסות ופרגולות. תכנון, ייצור והתקנה תחת קורת גג אחת.	\N	https://davidov-k.co.il	\N	\N	\N	\N	f	\N
\.


--
-- Name: advantages_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.advantages_id_seq', 10, true);


--
-- Name: capabilities_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.capabilities_id_seq', 9, true);


--
-- Name: capability_stats_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.capability_stats_id_seq', 4, true);


--
-- Name: core_domains_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.core_domains_id_seq', 3, true);


--
-- Name: hero_content_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.hero_content_id_seq', 1, true);


--
-- Name: lead_project_types_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.lead_project_types_id_seq', 8, true);


--
-- Name: leads_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.leads_id_seq', 6, true);


--
-- Name: lifecycle_steps_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.lifecycle_steps_id_seq', 11, true);


--
-- Name: positioning_content_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.positioning_content_id_seq', 1, true);


--
-- Name: product_journey_stages_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.product_journey_stages_id_seq', 4, true);


--
-- Name: projects_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.projects_id_seq', 5, true);


--
-- Name: site_settings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.site_settings_id_seq', 1, true);


--
-- Name: advantages advantages_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.advantages
    ADD CONSTRAINT advantages_pkey PRIMARY KEY (id);


--
-- Name: capabilities capabilities_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.capabilities
    ADD CONSTRAINT capabilities_pkey PRIMARY KEY (id);


--
-- Name: capability_stats capability_stats_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.capability_stats
    ADD CONSTRAINT capability_stats_pkey PRIMARY KEY (id);


--
-- Name: core_domains core_domains_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.core_domains
    ADD CONSTRAINT core_domains_pkey PRIMARY KEY (id);


--
-- Name: hero_content hero_content_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.hero_content
    ADD CONSTRAINT hero_content_pkey PRIMARY KEY (id);


--
-- Name: lead_project_types lead_project_types_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lead_project_types
    ADD CONSTRAINT lead_project_types_pkey PRIMARY KEY (id);


--
-- Name: leads leads_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.leads
    ADD CONSTRAINT leads_pkey PRIMARY KEY (id);


--
-- Name: lifecycle_steps lifecycle_steps_key_unique; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lifecycle_steps
    ADD CONSTRAINT lifecycle_steps_key_unique UNIQUE (key);


--
-- Name: lifecycle_steps lifecycle_steps_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lifecycle_steps
    ADD CONSTRAINT lifecycle_steps_pkey PRIMARY KEY (id);


--
-- Name: positioning_content positioning_content_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.positioning_content
    ADD CONSTRAINT positioning_content_pkey PRIMARY KEY (id);


--
-- Name: product_journey_stages product_journey_stages_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.product_journey_stages
    ADD CONSTRAINT product_journey_stages_pkey PRIMARY KEY (id);


--
-- Name: projects projects_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_pkey PRIMARY KEY (id);


--
-- Name: projects projects_slug_unique; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_slug_unique UNIQUE (slug);


--
-- Name: site_settings site_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.site_settings
    ADD CONSTRAINT site_settings_pkey PRIMARY KEY (id);


--
-- PostgreSQL database dump complete
--

\unrestrict oHCPr5t3hEcftl9GgccgTch08GixgXXkxYCARw2eiIzXTP1We4eWPpYloRlTkyr

