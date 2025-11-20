import {ArtistLinks, ArtistLinksUpdate} from 'src/services/artistService';

type RawLinksCreate = string | string[] | undefined | null;
type RawLinksUpdate = string | ArtistLinksUpdate | undefined | null;

export function parseCreateLinks(raw: RawLinksCreate): ArtistLinks | undefined {
  if (!raw) {
    return undefined;
  }

  if (typeof raw === 'string') {
    const trimmed = raw.trim();

    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return {urls: parsed};
        }
      } catch {
        return {urls: [trimmed.replace(/^\[|\]$/g, '')]};
      }
    }

    return {urls: [trimmed.replace(/^"(.*)"$/, '$1')]};
  }

  if (Array.isArray(raw)) {
    return {urls: raw};
  }

  return undefined;
}

export function parseUpdateLinks(
  raw: RawLinksUpdate,
): ArtistLinksUpdate | undefined {
  if (!raw) {
    return undefined;
  }

  if (typeof raw === 'string') {
    const trimmed = raw.trim();

    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
      try {
        const parsed = JSON.parse(trimmed);

        return {
          deleteIds: parsed.deleteIds,
          newUrls: parsed.newUrls,
          update: parsed.update,
        };
      } catch {
        return {newUrls: [trimmed]};
      }
    }

    return {newUrls: [trimmed.replace(/^"(.*)"$/, '$1')]};
  }

  if (typeof raw === 'object') {
    return raw;
  }

  return undefined;
}
