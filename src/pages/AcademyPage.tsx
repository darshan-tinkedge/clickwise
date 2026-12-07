import { motion } from 'framer-motion';
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Briefcase, CheckCircle2, Compass, Drama, Fish, Globe, GraduationCap, KeyRound, Landmark, MessageSquareWarning, Siren, Smartphone, XCircle } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/ui/PageHeader';
import { ACADEMY_TOPICS, type AcademyTopic } from '../data/academy';
import { bumpCounter } from '../services/storage';

const ICONS = { fish: Fish, drama: Drama, smartphone: Smartphone, globe: Globe, key: KeyRound, briefcase: Briefcase, graduation: GraduationCap, alert: AlertTriangle, siren: Siren, compass: Compass };

/** Decorative illustration made from icons and shapes (no external images). */
function Illustration({ topic, size = 'lg' }: { topic: AcademyTopic; size?: 'sm' | 'lg' }) {
  const Icon = ICONS[topic.icon];
  const big = size === 'lg';
  return (
    <div className={`relative grid place-items-center overflow-hidden rounded-2xl ${big ? 'h-56' : 'h-28'}`} style={{ background: `radial-gradient(circle at 50% 40%, ${topic.color}33, transparent 70%), linear-gradient(135deg, #0d1b3d, #060d1f)` }}>
      <div className="grid-bg absolute inset-0 opacity-60" />
      <motion.div className="absolute rounded-full border" style={{ borderColor: `${topic.color}55`, width: big ? 170 : 90, height: big ? 170 : 90 }} animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 3 }} />
      <div className="absolute rounded-full border border-dashed" style={{ borderColor: `${topic.color}33`, width: big ? 220 : 110, height: big ? 220 : 110 }} />
      <div className="relative grid place-items-center rounded-2xl" style={{ width: big ? 96 : 52, height: big ? 96 : 52, background: `${topic.color}22`, boxShadow: `0 0 40px -6px ${topic.color}`, color: topic.color }}>
        <Icon size={big ? 52 : 28} />
      </div>
    </div>
  );
}

export default function AcademyPage() {
  const { topicId } = useParams();
  const topic = ACADEMY_TOPICS.find((t) => t.id === topicId);
  useEffect(() => {
    if (topic) bumpCounter('academyViews');
  }, [topic]);
  return topic ? <TopicDetail topic={topic} /> : <TopicGrid />;
}

function TopicGrid() {
  return (
    <div>
      <PageHeader
        eyebrow="Learn · Grades 9–10"
        title="Cyber Safety Academy"
        subtitle="Ten short lessons on how scams work and how to protect yourself and your family. Tap a topic to begin."
        icon={<BookOpen size={24} />}
      />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        {ACADEMY_TOPICS.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <Link to={`/academy/${t.id}`} className="panel group block h-full overflow-hidden transition hover:-translate-y-1 hover:border-white/20">
              <Illustration topic={t} size="sm" />
              <div className="p-5">
                <div className="text-xs font-semibold" style={{ color: t.color }}>
                  Lesson {i + 1}
                </div>
                <h3 className="mt-1 text-lg font-bold text-white">{t.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{t.summary}</p>
                <div className="mt-3 flex items-center gap-1 text-sm font-semibold text-cyber-300 opacity-80 group-hover:opacity-100">
                  Read lesson <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TopicDetail({ topic }: { topic: AcademyTopic }) {
  const navigate = useNavigate();
  const idx = ACADEMY_TOPICS.findIndex((t) => t.id === topic.id);
  const prev = ACADEMY_TOPICS[idx - 1];
  const next = ACADEMY_TOPICS[idx + 1];

  return (
    <div>
      <Button variant="ghost" size="sm" icon={<ArrowLeft size={16} />} onClick={() => navigate('/academy')} className="mb-4">
        All lessons
      </Button>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="panel overflow-hidden">
            <Illustration topic={topic} />
            <div className="p-6">
              <div className="text-sm font-semibold" style={{ color: topic.color }}>
                Lesson {idx + 1} of {ACADEMY_TOPICS.length}
              </div>
              <h1 className="mt-1 text-3xl font-bold text-white">{topic.title}</h1>
              <p className="mt-3 text-xl text-slate-200">{topic.summary}</p>
              <div className="mt-4 space-y-3 text-lg leading-relaxed text-slate-300">
                {topic.explanation.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          {topic.example && (
            <div className="panel p-6">
              <div className="label-caps mb-3 flex items-center gap-2">
                <MessageSquareWarning size={14} /> Realistic fictional example
              </div>
              <div className="rounded-xl border border-white/10 bg-navy-950/70 p-4">
                <div className="text-xs text-slate-500">{topic.example.from}</div>
                <p className="mt-1 font-mono text-slate-200">{topic.example.text}</p>
              </div>
              <p className="mt-3 flex items-start gap-2 text-slate-300">
                <AlertTriangle size={18} className="mt-0.5 shrink-0 text-warn-400" /> {topic.example.note}
              </p>
            </div>
          )}

          {topic.officialSources && (
            <div className="panel border-electric-500/30 p-6">
              <div className="label-caps mb-3 flex items-center gap-2">
                <Landmark size={14} /> Official reporting channels (Government of India)
              </div>
              <ul className="space-y-3">
                {topic.officialSources.map((s) => (
                  <li key={s.name} className="rounded-xl bg-white/[0.03] p-3">
                    <div className="font-semibold text-white">{s.name}</div>
                    <div className="font-mono text-cyber-300">{s.detail}</div>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate-500">Sources: official government portals listed above. Procedures can change — always check the official website for the latest information. Addresses are shown as text; type them into your browser yourself.</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="panel p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <AlertTriangle size={20} className="text-warn-400" /> Warning signs
            </h2>
            <ul className="mt-3 space-y-2">
              {topic.warningSigns.map((w) => (
                <li key={w} className="flex items-start gap-2 text-slate-200">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-warn-400" /> {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-safe-400">
              <CheckCircle2 size={20} /> Do
            </h2>
            <ul className="mt-3 space-y-2">
              {topic.dos.map((w) => (
                <li key={w} className="flex items-start gap-2 text-slate-200">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-safe-400" /> {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-danger-400">
              <XCircle size={20} /> Don't
            </h2>
            <ul className="mt-3 space-y-2">
              {topic.donts.map((w) => (
                <li key={w} className="flex items-start gap-2 text-slate-200">
                  <XCircle size={18} className="mt-0.5 shrink-0 text-danger-400" /> {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-between gap-3">
            {prev ? (
              <Button icon={<ArrowLeft size={16} />} onClick={() => navigate(`/academy/${prev.id}`)}>
                Previous
              </Button>
            ) : (
              <span />
            )}
            {next ? (
              <Button variant="primary" onClick={() => navigate(`/academy/${next.id}`)}>
                Next lesson <ArrowRight size={16} />
              </Button>
            ) : (
              <Button variant="primary" onClick={() => navigate('/challenge')}>
                Take the Cyber Challenge <ArrowRight size={16} />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
