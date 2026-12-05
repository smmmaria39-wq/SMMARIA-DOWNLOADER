export const supportedPlatforms = ['tiktok','instagram','facebook','youtube','twitter','pinterest','reddit','snapchat','threads','twitch'];
export function detectPlatform(url) {
  try {
    const host = new URL(url).hostname.toLowerCase().replace(/^www\./,'');
    if (host.includes('tiktok.com')) return 'tiktok';
    if (host.includes('instagram.com')) return 'instagram';
    if (host.includes('facebook.com') || host === 'fb.watch') return 'facebook';
    if (host.includes('youtube.com') || host === 'youtu.be') return 'youtube';
    if (host === 'x.com' || host === 'twitter.com') return 'twitter';
    if (host.includes('pinterest.')) return 'pinterest';
    if (host === 'reddit.com' || host.endsWith('.reddit.com')) return 'reddit';
    if (host.includes('snapchat.com')) return 'snapchat';
    if (host.includes('threads.net')) return 'threads';
    if (host.includes('twitch.tv')) return 'twitch';
  } catch {}
  return null;
}
