import Image from "next/image";

export default function TapedPhoto({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string | null;
  alt: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={`relative mx-auto w-full max-w-sm ${className}`}>
      <div className="relative rotate-2 bg-white p-3 pb-14 shadow-[0_12px_30px_-12px_rgba(34,32,28,0.4)]">
        {/* the piece of tape */}
        <span
          aria-hidden
          className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-highlight/70"
        />
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper-dark">
          {src ? (
            <Image
              src={src}
              alt={alt}
              fill
              priority
              sizes="(min-width: 768px) 384px, 90vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center font-hand text-2xl text-ink-soft">
              your photo goes here
            </div>
          )}
        </div>
        <figcaption className="absolute inset-x-0 bottom-3 px-4 text-center font-hand text-xl text-ink-soft">
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}