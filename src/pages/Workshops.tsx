import { useState } from 'react';
import { useI18n } from '../i18n';
import { topics, workshops, type Kind } from '../data/workshops';
import { ContactButtons } from '../components/ContactButtons';
import { imgSrc } from '../components/Media';

export function Workshops() {
  const { t, lang } = useI18n();
  const [kind, setKind] = useState<'all' | Kind>('all');
  const [topic, setTopic] = useState('');
  const [aud, setAud] = useState('');
  const list = workshops.filter((w) =>
    (kind === 'all' || w.kind === kind) && (!topic || w.topic === topic) &&
    (!aud || (aud === 'en' ? w.language === 'en' : w.audience === aud)));
  const tab = (id: 'all' | Kind, label: string) => <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)}>{label}</button>;
  const chip = (cur: string, set: (v: string) => void, id: string, label: string) => <button key={id} type="button" aria-pressed={cur === id} onClick={() => set(cur === id ? '' : id)}>{label}</button>;
  return (
    <section className="section">
      <div className="wrap">
        <h1 className="h1">{t('workshopsTitle')}</h1>
        <p className="lead cat-intro">{t('workshopsIntro')}</p>
        <div className="tabs" role="group" aria-label={t('workshopsTitle')}>
          {tab('all', t('tabAll'))}{tab('workshop', t('tabWorkshop'))}{tab('course', t('tabCourse'))}
        </div>
        <div className="filterbar">
          <div className="chipset" role="group" aria-label={t('topic')}><span className="chipset-l">{t('topic')}</span>{topics.map((x) => chip(topic, setTopic, x.id, x[lang]))}</div>
          <div className="chipset" role="group" aria-label={t('audienceLang')}><span className="chipset-l">{t('audienceLang')}</span>
            {chip(aud, setAud, 'adults', t('forAdults'))}{chip(aud, setAud, 'children', t('forChildren'))}{chip(aud, setAud, 'en', t('englishClass'))}</div>
        </div>
        {list.length === 0 ? (
          <div className="empty-cat"><p>{t('workshopsInvite')}</p><ContactButtons name={t('workshopsTitle')} /></div>
        ) : (
          <div className="grid grid-3-fixed">
            {list.map((w) => (
              <article key={w.slug} className="wcard">
                <div className="acard-media">{w.image && <img className="media-img" src={imgSrc(w.image)} alt={lang === 'en' ? w.titleEn : w.titleVi} loading="lazy" />}</div>
                <p className="acard-genre">{w.kind === 'course' ? t('tabCourse') : t('tabWorkshop')} · {lang === 'en' ? w.durationEn : w.duration} · {w.language.toUpperCase()}</p>
                <h2 className="acard-title">{lang === 'en' ? w.titleEn : w.titleVi}</h2>
                <p className="acard-sum">{lang === 'en' ? w.summaryEn : w.summaryVi}</p>
                <p className="acard-meta">{w.audience === 'children' ? t('forChildren') : t('forAdults')} · {lang === 'en' ? w.scheduleEn : w.schedule}</p>
                <ContactButtons name={lang === 'en' ? w.titleEn : w.titleVi} />
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
