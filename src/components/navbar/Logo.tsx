import Link from "next/link";
import Image from "next/image";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Code Muse Technologies home">
      {/* Your custom image logo */}
      <div className="relative h-9 w-9 overflow-hidden rounded-lg">
        <Image
          src="/logo.png" // Make sure this matches the file you put in public/
          alt="Code Muse Logo"
          fill
          className="object-cover"
        />
      </div>
      <span className="flex flex-col leading-none">
        <span className="text-sm font-bold tracking-[0.18em] text-fg">CODE MUSE</span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.32em] text-fg-muted">TECHNOLOGIES</span>
      </span>
    </Link>
  );
}