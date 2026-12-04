import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applyMeta, getMeta } from '../lib/seo';

/** Giữ title, mô tả, canonical và dữ liệu có cấu trúc đúng theo trang đang xem. */
export function Seo() {
  const { pathname, search } = useLocation();
  useEffect(() => { applyMeta(getMeta(pathname, search.length > 1)); }, [pathname, search]);
  return null;
}
