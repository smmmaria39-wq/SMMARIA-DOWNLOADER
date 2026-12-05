export function initPlatformPage() {
  const platform = document.body.dataset.platform;
  if (platform) document.title = `${platform.charAt(0).toUpperCase()}${platform.slice(1)} Downloader | SMMARIA`;
}
