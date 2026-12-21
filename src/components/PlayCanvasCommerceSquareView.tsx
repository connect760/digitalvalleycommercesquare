import { useState, type ComponentProps } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { CommerceSquare3DView } from './CommerceSquare3DView';

type Props = ComponentProps<typeof CommerceSquare3DView>;

const PLAYCANVAS_RUNTIME_URL = 'https://launch.playcanvas.com/2718416';

export function PlayCanvasCommerceSquareView(props: Props) {
  const [useOriginalRenderer, setUseOriginalRenderer] = useState(false);

  if (useOriginalRenderer) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-[#1B325E] bg-[#0B1B3A] px-4 py-3">
          <span className="text-xs text-[#9BB0D4]">Original Three.js renderer (fallback)</span>
          <button
            type="button"
            onClick={() => setUseOriginalRenderer(false)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D9B471]/50 px-3 py-2 text-xs font-semibold text-[#D9B471] hover:bg-[#D9B471]/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Open PlayCanvas world
          </button>
        </div>
        <CommerceSquare3DView {...props} />
      </div>
    );
  }

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1B325E] bg-[#0B1B3A] px-4 py-3">
        <div>
          <div className="text-xs font-bold tracking-[0.12em] text-white">DIGITAL COMMERCE SQUARE</div>
          <div className="mt-1 text-[10px] text-[#00B7B3]">PLAYCANVAS SPATIAL WORLD · PLANET AMERICA</div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={PLAYCANVAS_RUNTIME_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D9B471]/50 px-3 py-2 text-xs font-semibold text-[#D9B471] hover:bg-[#D9B471]/10"
          >
            Open full screen <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setUseOriginalRenderer(true)}
            className="rounded-lg border border-[#47618C] px-3 py-2 text-xs text-[#9BB0D4] hover:text-white"
          >
            Original 3D fallback
          </button>
        </div>
      </div>
      <div className="relative h-[620px] w-full overflow-hidden rounded-2xl border border-[#1B325E] bg-[#060F22] lg:h-[680px]">
        <iframe
          title="Digital Commerce Square PlayCanvas 3D world"
          src={PLAYCANVAS_RUNTIME_URL}
          className="h-full w-full border-0"
          allow="fullscreen; autoplay; xr-spatial-tracking"
          allowFullScreen
        />
      </div>
    </section>
  );
}
