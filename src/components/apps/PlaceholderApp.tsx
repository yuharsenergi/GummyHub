import type { AppConfigItem } from '../../data/appsConfig';

interface PlaceholderAppProps {
  app: AppConfigItem;
}

export function PlaceholderApp({ app }: PlaceholderAppProps) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-[#E5E2DC] bg-white p-8 text-center">
      <h2 className="text-2xl font-semibold tracking-tight text-[#171716]">
        {app.label}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
        {app.description}
      </p>
      <p className="mt-6 border-t border-[#E5E2DC] pt-5 text-xs text-[#57534E]">
        Pasang komponen React asli untuk {app.label} lalu daftarkan pada properti{' '}
        <code className="font-mono text-[#171716]">component</code> di{' '}
        <code className="font-mono text-[#171716]">src/data/appsConfig.ts</code>.
      </p>
    </div>
  );
}
