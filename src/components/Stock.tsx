import type { StockStatus } from '../data/types';
import { useI18n } from '../i18n';

export function Stock({ status }: { status: StockStatus }) {
  const { t } = useI18n();
  const label = { 'in-stock': t('stock_in'), 'out-of-stock': t('stock_out'), preorder: t('stock_pre'), contact: t('stock_contact'), import: t('stock_import') }[status];
  return <span className="stock" data-status={status}>{label}</span>;
}
