import Image from "next/image";

// Official Temidire Group of Schools emblem.
// Navy and gold circular seal with the graduation cap, books, torch and the
// motto "LET YOUR LIGHT SHINE". The source file lives at
// public/images/school-emblem.png; swap that file to change the logo everywhere.
export default function Crest({
  className = "",
  priority = false,
}: {
  /** Kept for backwards compatibility; the motto is part of the emblem image. */
  motto?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/images/school-emblem.png"
      alt="Temidire Group of Schools emblem — Let Your Light Shine"
      width={1024}
      height={1024}
      priority={priority}
      sizes="(max-width: 768px) 96px, 160px"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
