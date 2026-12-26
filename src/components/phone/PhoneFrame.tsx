import fs from 'node:fs';
import path from 'node:path';
import AppScreen, { type ScreenName } from './AppScreens';

interface PhoneFrameProps {
  /** Which app screen to show. */
  screen: ScreenName;
  /** What a screen-reader user needs to know about the picture. */
  alt: string;
  className?: string;
}

/**
 * Looks for a real screenshot at `public/app-screens/<screen>.png` at build time.
 * When the file exists the site shows it; otherwise the illustrated screen is used.
 * So the owner only has to drop in the real images with these names to upgrade every phone on the site.
 */
function screenshotUrl(screen: ScreenName): string | null {
  const file = path.join(process.cwd(), 'public', 'app-screens', `${screen}.png`);
  return fs.existsSync(file) ? `/app-screens/${screen}.png` : null;
}

/** A phone body around an app screen (real screenshot if available, otherwise an illustration). */
export default function PhoneFrame({ screen, alt, className = '' }: PhoneFrameProps) {
  const real = screenshotUrl(screen);
  return (
    <figure
      role="img"
      aria-label={alt}
      className={`relative mx-auto w-[260px] shrink-0 rounded-[2.4rem] bg-[#0a1f17] p-[8px] shadow-phone ring-1 ring-black/10 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[13px] z-10 h-[14px] w-[64px] -translate-x-1/2 rounded-full bg-[#0a1f17]"
      />
      <div className="h-[540px] w-full overflow-hidden rounded-[1.95rem] bg-background">
        {real ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={real}
            alt=""
            width={1080}
            height={2280}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <AppScreen name={screen} />
        )}
      </div>
    </figure>
  );
}
