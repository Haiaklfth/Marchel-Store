import { useState } from "react";
import BrandLogo from "../brand/BrandLogo";

function AuthEditorialPanel({ image, fallbackImage, imageAlt, eyebrow, headline, copy }) {
  const [imageSource, setImageSource] = useState(image);
  const [imageFailed, setImageFailed] = useState(false);

  const handleImageError = () => {
    if (imageSource !== fallbackImage) {
      setImageSource(fallbackImage);
      return;
    }
    setImageFailed(true);
  };

  return (
    <aside className="auth-visual-panel relative isolate flex min-h-[300px] flex-col justify-between overflow-hidden bg-editorial-paper sm:min-h-[350px] md:sticky md:top-0 md:h-screen md:min-h-[620px]">
      <div className="auth-photo-reveal absolute inset-0 flex items-center justify-center" aria-hidden={imageFailed || undefined}>
        {!imageFailed ? (
          <img
            src={imageSource}
            alt={imageAlt}
            onError={handleImageError}
            fetchPriority="high"
            className="auth-cinematic-image h-full w-full object-contain p-5 mix-blend-multiply sm:p-8 lg:p-[8vh]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-8 text-center font-display text-2xl text-forest-ink/60 sm:text-3xl">
            Marchel Store
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-start justify-between p-6 sm:p-8 lg:p-10">
        <BrandLogo tone="dark" size="md" className="auth-enter auth-enter-brand" />
        <span className="auth-enter auth-enter-eyebrow hidden text-xs uppercase tracking-[0.18em] text-forest-ink/65 sm:inline">Marketplace | Indonesia</span>
      </div>

      <div className="relative z-10 mt-auto bg-gradient-to-t from-secondary-background via-secondary-background/90 to-secondary-background/0 px-6 pb-7 pt-20 text-text-primary sm:px-10 sm:pb-10 sm:pt-28 lg:px-14 lg:pb-14">
        <p className="auth-enter auth-enter-editorial-eyebrow mb-3 text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">{eyebrow}</p>
        <h2 className="auth-enter auth-enter-headline max-w-[15ch] font-display text-3xl font-normal leading-tight tracking-tight sm:text-4xl lg:text-5xl">{headline}</h2>
        <p className="auth-enter auth-enter-copy mt-4 max-w-md text-sm leading-6 text-text-secondary sm:text-base">{copy}</p>
      </div>
    </aside>
  );
}

export default AuthEditorialPanel;
