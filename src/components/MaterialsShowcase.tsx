import { useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  MATERIAL_SAMPLES,
  type MaterialSample,
} from '../config/business';

function MaterialSwatchVisual({ sample }: { sample: MaterialSample }) {
  const getBackground = () => {
    switch (sample.swatchStyle) {
      case 'wood':
        return {
          backgroundImage:
            'repeating-linear-gradient(90deg, #5c402c 0px, #6f4e37 10px, #4d3422 14px, #7b573e 24px)',
        };
      case 'marble':
        return {
          background:
            'linear-gradient(128deg, #f5f2ec 0%, #e8e1d7 38%, #c9b9a6 41%, #f3efe9 44%, #d6cec4 74%, #f5f2ec 100%)',
        };
      case 'granite':
        return {
          background:
            'radial-gradient(circle at 20% 30%, #4d4b48 1px, transparent 2px), radial-gradient(circle at 70% 60%, #7d7973 1px, transparent 2px), radial-gradient(circle at 40% 80%, #2c2b29 2px, transparent 3px), #201f1e',
          backgroundSize: '26px 26px',
        };
      case 'laminate':
        return {
          background:
            'linear-gradient(135deg, #2d2a27 0%, #3c3732 50%, #262321 100%)',
        };
      case 'glass':
        return {
          background:
            'repeating-linear-gradient(90deg, rgba(214,202,186,0.28) 0px, rgba(110,98,84,0.45) 8px, rgba(255,255,255,0.2) 14px), linear-gradient(180deg, #4b433b, #2b2622)',
        };
      case 'metal':
        return {
          background:
            'linear-gradient(115deg, #8c6e46 0%, #c6a477 32%, #e6cfb0 52%, #b08d5e 74%, #82653f 100%)',
        };
      case 'fabric':
        return {
          background:
            'repeating-linear-gradient(0deg, rgba(98,73,54,0.08) 0px, rgba(98,73,54,0.08) 2px, transparent 2px, transparent 6px), repeating-linear-gradient(90deg, rgba(98,73,54,0.08) 0px, rgba(98,73,54,0.08) 2px, transparent 2px, transparent 6px), #dfd4c3',
        };
      default:
        return {
          background:
            'radial-gradient(circle at 30% 40%, #cfc1ae 0%, #b5a38d 60%, #9b8871 100%)',
        };
    }
  };

  return (
    <div
      className="relative h-32 w-full overflow-hidden border-b border-[#F5F1E8]/10 transition-transform duration-500 group-hover:scale-[1.03]"
      style={getBackground()}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1917]/55 via-transparent to-transparent" />
    </div>
  );
}

export function MaterialsShowcase() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['natural-wood', 'marble']);

  const toggleMaterial = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedNames = MATERIAL_SAMPLES.filter((m) => selectedIds.includes(m.id)).map(
    (m) => m.name
  );

  const whatsappMessage =
    selectedNames.length > 0
      ? `Hello Viveks Interior Designer, I am interested in exploring these material possibilities for my project: ${selectedNames.join(', ')}. Please share available guidance.`
      : 'Hello Viveks Interior Designer, I would like to discuss interior material and finish possibilities for my project.';

  return (
    <section className="relative bg-[#141414] py-20 text-[#F5F1E8] sm:py-28">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F5F1E8]/12 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C6A477]">
              Tactile Palette Possibilities
            </p>
            <h2
              className="mt-2 font-serif font-medium leading-[1.08] text-[#F5F1E8]"
              style={{ fontSize: 'clamp(2.15rem, 4vw, 3.4rem)' }}
            >
              Materials &amp; Textures Showcase
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D8CBB8]">
              Select your favourite finish directions to include them in your WhatsApp enquiry. Shown as design possibilities, not guaranteed in-stock inventory.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C6A477] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#141414] transition-colors hover:bg-[#D9BE98]"
          >
            <MessageCircle className="h-4 w-4" />
            Send {selectedNames.length > 0 ? `${selectedNames.length} Selected` : 'Enquiry'} on WhatsApp
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIAL_SAMPLES.map((sample) => {
            const isSelected = selectedIds.includes(sample.id);
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => toggleMaterial(sample.id)}
                className={`service-card-tilt group flex cursor-pointer flex-col overflow-hidden border text-left transition-colors ${
                  isSelected
                    ? 'border-[#C6A477] bg-[#211E1B]'
                    : 'border-[#F5F1E8]/12 bg-[#1A1816] hover:border-[#C6A477]/50'
                }`}
                aria-pressed={isSelected}
              >
                <div className="relative w-full overflow-hidden">
                  <MaterialSwatchVisual sample={sample} />
                  <span
                    className={`absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full border text-xs transition-colors ${
                      isSelected
                        ? 'border-[#C6A477] bg-[#C6A477] text-[#141414]'
                        : 'border-[#F5F1E8]/40 bg-[#141414]/65 text-transparent'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[11px] tracking-[0.16em] text-[#C6A477]">
                    {sample.category}
                  </span>
                  <h3 className="mt-1 font-serif text-xl text-[#F5F1E8]">
                    {sample.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#D8CBB8]">
                    {sample.finish}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#D8CBB8]/75">
                    {sample.note}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
