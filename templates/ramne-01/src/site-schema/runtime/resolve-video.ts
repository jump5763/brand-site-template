import { mediaPathError } from "./media-policy.mjs";

export type SiteVideo = Readonly<{
  src: string;
  credit?: string;
}>;

export interface ResolvedVideo {
  src: string;
  credit?: string;
}

/**
 * Background video references follow the same storage rules as images: a local
 * file inside public/media, or a credential-free HTTP(S) URL. The check happens
 * at render time so a missing local file fails the build instead of shipping a
 * silently broken <video>.
 */
export function resolveVideo(video: SiteVideo): ResolvedVideo {
  const issue = mediaPathError(video.src);
  if (issue) throw new Error(`MEDIA_PATH_INVALID: ${issue}`);
  return {
    src: video.src,
    ...(video.credit === undefined ? {} : { credit: video.credit }),
  };
}
