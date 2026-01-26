import Link from 'next/link';
import { EXTERNAL_URLS } from '@/lib/constants';

interface Props {
  className?: string;
  children?: React.ReactNode;
}

export default function DownloadButton({ className = '', children = 'DOWNLOAD' }: Props) {
  return (
    <Link
      href={EXTERNAL_URLS.DOWNLOAD_APP}
      className={`inline-block bg-[#F4D03F] text-black font-bold text-xs tracking-wider px-6 py-3 rounded-full border border-black hover:translate-y-0.5 hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all ${className}`}
    >
      {children}
    </Link>
  );
}
