import { Button } from './Button';

interface CTASectionProps {
  title: string;
  description: string;
  primaryButton?: { text: string; onClick: () => void };
  secondaryButton?: { text: string; onClick: () => void };
}

export function CTASection({ title, description, primaryButton, secondaryButton }: CTASectionProps) {
  return (
    <section className="relative border-y border-slate-300 bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-12 text-center sm:px-10 sm:py-16">
        <h2 className="mx-auto mb-5 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          {title}
        </h2>
        
        <p className="mx-auto mb-8 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
          {description}
        </p>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          {primaryButton && (
            <Button
              variant="primary"
              size="lg"
              onClick={primaryButton.onClick}
              className="group"
            >
              {primaryButton.text}
              
            </Button>
          )}
          {secondaryButton && (
            <Button
              variant="outline"
              size="lg"
              onClick={secondaryButton.onClick}
            >
              {secondaryButton.text}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
