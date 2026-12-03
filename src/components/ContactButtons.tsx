import { useI18n } from '../i18n';
import { useToast } from './Toast';
import { messageFor, openChannel, type Channel } from '../lib/contact';

const channels: { id: Channel; label: string }[] = [
  { id: 'facebook', label: 'Facebook' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'zalo', label: 'Zalo' },
];

export function ContactButtons({ name, variant, order }: { name: string; variant?: string; order?: boolean }) {
  const { t, lang } = useI18n();
  const toast = useToast();
  const go = async (c: Channel) => {
    const r = await openChannel(c, messageFor(name, variant, lang, !!order));
    toast(r === 'opened' ? t('copied') : t('linkMissing'));
  };
  return (
    <div className={`contact${order ? ' contact-order' : ''}`}>
      <p className="contact-title">{order ? t('orderTitle') : t('contactTitle')}</p>
      <div className="contact-row">
        {channels.map((c) => (
          <button key={c.id} type="button" className={`btn ${order ? 'btn-solid' : 'btn-line'}`} onClick={() => go(c.id)}>{c.label}</button>
        ))}
      </div>
    </div>
  );
}
