import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article className="border-l-2 border-blue-700 bg-white px-5 py-5">
      <div className="mb-4 inline-flex text-blue-800">
        {icon}
      </div>

      <h3 className="mb-2 text-lg font-semibold text-slate-950">{title}</h3>
      <p className="text-sm leading-6 text-slate-700">{description}</p>
    </article>
  );
}
