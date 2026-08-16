// Twemoji SVG CDN mapping & helper functions for cross-platform emoji rendering

export const EMOJI_CODEPOINTS: Record<string, string> = {
  '🪙': '1fa99', // Gold Coin (Unicode 13.0 - fix for Windows tofu box)
  '💰': '1f4b0', // Money Bag
  '💵': '1f4b5', // Banknote
  '💸': '1f4b8', // Money with Wings
  '💎': '1f48e', // Gem
  '✨': '2728',  // Sparkles
  '⭐': '2b50',  // Star
  '★': '2b50',   // Star
  '❤️': '2764',  // Red Heart
  '💖': '1f496', // Sparkling Heart
  '💗': '1f497', // Growing Heart
  '😭': '1f62d', // Loudly Crying Face
  '🤑': '1f911', // Money-Mouth Face
  '🎁': '1f381', // Wrapped Gift
  '🎉': '1f389', // Party Popper
  '🐷': '1f437', // Pig Face
  '😶': '1f636', // Face Without Mouth
  '🔒': '1f512', // Locked Padlock
  '📜': '1f4dc', // Scroll
  '👑': '1f451', // Crown
  '💬': '1f4ac', // Speech Balloon
  '❌': '274c',  // Cross Mark
  '🕹️': '1f579', // Joystick
  '🔇': '1f507', // Muted Speaker
  '🔊': '1f508', // Speaker High Volume
};

export const getTwemojiUrl = (emoji: string): string => {
  const code = EMOJI_CODEPOINTS[emoji] || '1fa99';
  return `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${code}.svg`;
};
