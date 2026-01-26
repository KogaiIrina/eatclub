import Link from 'next/link';
import Image from 'next/image';
import Logo from './img/eatclub.svg';
import DownloadButton from './DownloadButton';

export default function Header() {
  return (
    <header className="top-0 z-50 flex items-center justify-between px-4 py-3 md:px-8 md:py-5 bg-[var(--background)] border-b border-gray-200 transition-[padding]">
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center justify-center">
          <Image
            src={Logo}
            alt="EatClub"
            height={40}
            className="h-12 md:h-16 w-auto transition-[height]"
          />
        </Link>
      </div>

      <DownloadButton className="md:hidden px-4 py-2.5" />
    </header>
  );
}
