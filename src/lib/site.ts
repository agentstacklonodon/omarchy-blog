export const SITE = {
  name: 'Superkey',
  tagline: 'Notes on Omarchy',
  description:
    'An independent journal about Omarchy, the opinionated Arch Linux and Hyprland desktop by DHH. Written by Richard Franklin in the UK.',
  author: 'Richard Franklin',
  locale: 'en-GB',
  location: 'United Kingdom',
};

export function absoluteUrl(path: string, site: URL | undefined): string {
  const base = site ?? new URL('http://127.0.0.1:4321');
  return new URL(path, base).href;
}
