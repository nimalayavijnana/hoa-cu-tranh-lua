import { useI18n } from '../i18n';
import { useToast } from './Toast';
import { messageFor, openChannel, type Channel } from '../lib/contact';

export function ContactButtons({ name, variant, order }: { name: string; variant?: string; order?: boolean }) {
  const { t, lang } = useI18n();
  const toast = useToast();
  const go = async (c: Channel) => {
    const r = await openChannel(c, messageFor(name, variant, lang, !!order));
    toast(r === 'opened' ? t('copied') : t('linkMissing'));
  };
  return (
    <div className="contact">
      <button type="button" className="btn btn-solid btn-primary" onClick={() => go('zalo')}>{order ? t('quoteCta') : t('primaryCta')}</button>
      <p className="contact-alt">
        <span>{t('orMessage')}</span>
        <button type="button" className="link-btn" onClick={() => go('facebook')}>Facebook</button>
        <button type="button" className="link-btn" onClick={() => go('instagram')}>Instagram</button>
      </p>
    </div>
  );
}
