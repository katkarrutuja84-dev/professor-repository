import { useRef } from 'react';
import { Trash2, Upload } from 'lucide-react';

interface PortraitFrameProps {
  portraitDataUrl: string | null;
  fullName: string;
  onUploadPortrait: (dataUrl: string) => void;
  onRemovePortrait: () => void;
  aspectClass?: string;
  compact?: boolean;
}

export default function PortraitFrame({
  portraitDataUrl,
  fullName,
  onUploadPortrait,
  onRemovePortrait,
  aspectClass = 'aspect-[4/5]',
  compact = false,
}: PortraitFrameProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPortrait(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="group relative w-full h-full">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label={`Upload official portrait photograph of ${fullName}`}
      />

      {/* Subtle architectural offset border behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-3 top-3 left-3 border border-[#B89352]/45 dark:border-[#D4B475]/35"
      />

      <div
        className={`relative w-full ${aspectClass} overflow-hidden border border-[#D4CEC0] dark:border-[#1E3452] bg-[#0B192C] dark:bg-[#0F2038]`}
      >
        {portraitDataUrl ? (
          <>
            <img
              src={portraitDataUrl}
              alt={`Official portrait of ${fullName}`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-[#081322]/85 via-[#081322]/45 to-transparent p-4 pt-12 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#F8F6F1]/95 px-3 py-1.5 text-xs font-medium text-[#0B192C] transition-colors hover:bg-white cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                Replace Portrait
              </button>
              <button
                type="button"
                onClick={onRemovePortrait}
                aria-label="Remove portrait photograph"
                className="inline-flex items-center justify-center rounded-md bg-[#0B192C]/80 border border-[#F8F6F1]/25 p-1.5 text-[#F8F6F1] transition-colors hover:bg-[#8B2635] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </>
        ) : (
          /* Refined Editorial Monogram Frame (No fake / substituted person photograph) */
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#0E223D] via-[#0B192C] to-[#081322] p-8 text-center text-[#F5F2EA]">
            {/* Minimalist architectural corner hairlines */}
            <span aria-hidden="true" className="absolute top-5 left-5 h-7 w-7 border-t border-l border-[#D4B475]/55" />
            <span aria-hidden="true" className="absolute top-5 right-5 h-7 w-7 border-t border-r border-[#D4B475]/55" />
            <span aria-hidden="true" className="absolute bottom-5 left-5 h-7 w-7 border-b border-l border-[#D4B475]/55" />
            <span aria-hidden="true" className="absolute bottom-5 right-5 h-7 w-7 border-b border-r border-[#D4B475]/55" />

            {/* Subtle compass-like radial hairline SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              className={`mb-5 ${compact ? 'h-28 w-28' : 'h-40 w-40'} text-[#D4B475]/30`}
              fill="none"
            >
              <circle cx="110" cy="110" r="96" stroke="currentColor" strokeWidth="0.75" />
              <circle cx="110" cy="110" r="82" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 5" />
              <line x1="110" y1="6" x2="110" y2="24" stroke="currentColor" strokeWidth="0.75" />
              <line x1="110" y1="196" x2="110" y2="214" stroke="currentColor" strokeWidth="0.75" />
              <line x1="6" y1="110" x2="24" y2="110" stroke="currentColor" strokeWidth="0.75" />
              <line x1="196" y1="110" x2="214" y2="110" stroke="currentColor" strokeWidth="0.75" />
              <text
                x="110"
                y="123"
                textAnchor="middle"
                fill="#E5CFA0"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="58"
                fontWeight="500"
                letterSpacing="4"
              >
                KD
              </text>
            </svg>

            <p className="font-serif text-xl sm:text-2xl font-medium tracking-wide text-[#F5F2EA]">
              {fullName}
            </p>
            <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-[#B4C0CF]">
              Reserved exclusively for her verified official photograph. No substitute image is displayed.
            </p>

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#D4B475]/60 bg-[#D4B475]/10 px-4 py-2 text-xs font-medium tracking-wide text-[#E5CFA0] transition-colors hover:bg-[#D4B475] hover:text-[#081322] cursor-pointer whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload Official Portrait
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
