export interface AppRegistryEntry {
  id: string;
  label: string;
  shortDesc: string;
  accentHex: string;
  softBgHex: string;
}

export type TransitionDirection = 1 | -1;

export interface AppDraftInput {
  name: string;
  shortDesc: string;
  accentKey: 'amber' | 'slate' | 'rose' | 'teal';
}

export interface AppDraftValidation {
  valid: boolean;
  error?: string;
  slug: string;
  componentName: string;
}

export const ACCENT_PRESETS: Record<
  AppDraftInput['accentKey'],
  { label: string; hex: string; softBg: string }
> = {
  amber: { label: 'Amber', hex: '#B45309', softBg: '#FFFBEB' },
  slate: { label: 'Slate', hex: '#334155', softBg: '#F1F5F9' },
  rose: { label: 'Rose', hex: '#BE123C', softBg: '#FFF1F2' },
  teal: { label: 'Teal', hex: '#0F766E', softBg: '#F0FDFA' },
};

export function createAppSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function createComponentName(name: string): string {
  const cleaned = name
    .trim()
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
  return cleaned ? `${cleaned}App` : 'CustomApp';
}

export function resolveSelectedAppId(
  requestedId: string | null | undefined,
  entries: ReadonlyArray<{ id: string }>,
): string | null {
  const normalized = requestedId?.trim().toLowerCase();
  if (!normalized) {
    return null;
  }
  const matched = entries.find((entry) => entry.id.toLowerCase() === normalized);
  return matched ? matched.id : null;
}

export function resolveActiveAppId(
  requestedId: string | null | undefined,
  entries: ReadonlyArray<{ id: string }>,
): string {
  if (entries.length === 0) {
    return '';
  }
  return resolveSelectedAppId(requestedId, entries) ?? entries[0].id;
}

export function getTransitionDirection(
  prevId: string,
  nextId: string,
  entries: ReadonlyArray<{ id: string }>,
): TransitionDirection {
  const prevIndex = entries.findIndex((entry) => entry.id === prevId);
  const nextIndex = entries.findIndex((entry) => entry.id === nextId);
  if (prevIndex === -1 || nextIndex === -1 || nextIndex >= prevIndex) {
    return 1;
  }
  return -1;
}

export function getNextTabIndex(
  currentIndex: number,
  key: 'ArrowLeft' | 'ArrowRight' | 'Home' | 'End',
  total: number,
): number {
  if (total <= 0) return 0;
  if (key === 'Home') return 0;
  if (key === 'End') return total - 1;
  if (key === 'ArrowRight') return (currentIndex + 1) % total;
  return (currentIndex - 1 + total) % total;
}

export function validateAppDraft(
  draft: AppDraftInput,
  existingIds: ReadonlyArray<string>,
): AppDraftValidation {
  const trimmedName = draft.name.trim();
  if (!trimmedName) {
    return {
      valid: false,
      error: 'Masukkan nama aplikasi terlebih dahulu.',
      slug: '',
      componentName: '',
    };
  }
  const slug = createAppSlug(trimmedName);
  if (!slug) {
    return {
      valid: false,
      error: 'Nama aplikasi harus mengandung huruf atau angka.',
      slug: '',
      componentName: '',
    };
  }
  if (existingIds.some((id) => id.toLowerCase() === slug)) {
    return {
      valid: false,
      error: `ID "${slug}" sudah terdaftar di navigasi.`,
      slug,
      componentName: createComponentName(trimmedName),
    };
  }
  return {
    valid: true,
    slug,
    componentName: createComponentName(trimmedName),
  };
}

export function generateConfigSnippet(entry: {
  id: string;
  label: string;
  shortDesc: string;
  accentHex: string;
  softBgHex: string;
  componentName: string;
}): string {
  const safeDesc = entry.shortDesc.trim() || `Ruang kerja interaktif untuk ${entry.label}.`;
  return `{
  id: '${entry.id}',
  label: '${entry.label}',
  tagline: 'Modul tambahan',
  description: '${safeDesc.replace(/'/g, "\\'")}',
  accentHex: '${entry.accentHex}',
  softBgHex: '${entry.softBgHex}',
  imageSrc: '/src/assets/images/${entry.id}_showcase.jpg',
  imageAlt: 'Pratinjau ${entry.label}',
  category: 'Utilitas',
  component: ${entry.componentName},
},`;
}
