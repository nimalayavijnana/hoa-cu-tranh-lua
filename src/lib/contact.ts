import { site, isPlaceholder } from '../data/site';

export type Channel = 'facebook' | 'instagram' | 'zalo';

export const messageFor = (name: string, variant: string | undefined, lang: 'vi' | 'en', order: boolean) => {
  const v = variant ? ` (${variant})` : '';
  return lang === 'en'
    ? order ? `Hello, I would like to order ${name}${v}.` : `Hello, I would like more information and the availability of ${name}${v}.`
    : order ? `Xin chào, tôi muốn đặt mua sản phẩm ${name}${v}.` : `Xin chào, tôi muốn hỏi thêm thông tin và tình trạng sản phẩm ${name}${v}.`;
};

export const channelUrl = (c: Channel) =>
  c === 'zalo' ? (isPlaceholder(site.zalo) ? '' : `https://zalo.me/${site.zalo}`) : site[c];

/** Facebook/Instagram/Zalo không cho điền sẵn tin nhắn qua link, nên nội dung được sao chép vào clipboard. */
export async function openChannel(c: Channel, msg: string): Promise<'opened' | 'missing'> {
  try { await navigator.clipboard.writeText(msg); } catch { /* bỏ qua */ }
  const url = channelUrl(c);
  if (isPlaceholder(url)) return 'missing';
  window.open(url, '_blank', 'noopener');
  return 'opened';
}
