export type SocialPlatform =
  | "spotify"
  | "youtube"
  | "instagram"
  | "facebook"
  | "tiktok"
  | "twitter"
  | "vk"
  | "ok";

interface PlatformConfig {
  name: string;
  svgPath: string; // Путь к SVG файлу
  keywords: string[];
}

const PLATFORM_CONFIGS: Record<SocialPlatform, PlatformConfig> = {
  spotify: {
    name: "Spotify",
    svgPath: "src/assets/svg/Spoty_F.svg",
    keywords: ["spotify"],
  },
  youtube: {
    name: "YouTube",
    svgPath: "src/assets/svg/Youtube_F.svg",
    keywords: ["youtube", "youtu.be"],
  },
  instagram: {
    name: "Instagram",
    svgPath: "src/assets/svg/Instagram_F.svg",
    keywords: ["instagram"],
  },
  facebook: {
    name: "Facebook",
    svgPath: "src/assets/svg/facebook_F.svg",
    keywords: ["facebook"],
  },
  vk: {
    name: "VK",
    svgPath: "src/assets/svg/vk.svg",
    keywords: ["vk"],
  },
  ok: {
    name: "OK",
    svgPath: "src/assets/svg/ok.svg",
    keywords: ["ok"],
  },
  tiktok: {
    name: "TikTok",
    svgPath: "src/assets/svg/tiktok_F.svg",
    keywords: ["tiktok"],
  },
  twitter: {
    name: "Twitter/X",
    svgPath: "src/assets/svg/twitter_F.svg",
    keywords: ["twitter", "x.com"],
  },
};

/**
 * Определяет платформу по URL
 */
export function detectPlatform(url: string): SocialPlatform | undefined {
  const lowercaseUrl = url.toLowerCase();

  for (const [platform, config] of Object.entries(PLATFORM_CONFIGS)) {
    // Для apple-music проверяем наличие обоих слов
    if (platform === "apple-music") {
      if (config.keywords.every(keyword => lowercaseUrl.includes(keyword))) {
        return platform as SocialPlatform;
      }
      continue;
    }

    // Для остальных достаточно одного совпадения
    if (config.keywords.some(keyword => lowercaseUrl.includes(keyword))) {
      return platform as SocialPlatform;
    }
  }

  return undefined;
}

/**
 * Возвращает путь к SVG файлу платформы
 */
export function getPlatformSvgPath(platform: SocialPlatform): string {
  return PLATFORM_CONFIGS[platform]?.svgPath || "";
}

/**
 * Возвращает отображаемое имя платформы
 */
export function getPlatformName(platform: SocialPlatform): string {
  return PLATFORM_CONFIGS[platform]?.name || "Link";
}

/**
 * Фильтрует ссылки по указанным платформам
 */
export function filterLinksByPlatforms(
  links: Array<{ url: string; platform?: string }>,
  platforms: SocialPlatform[],
): Record<SocialPlatform, { url: string; platform?: string } | null> {
  const result = {} as Record<SocialPlatform, { url: string; platform?: string } | null>;

  platforms.forEach(platform => {
    const config = PLATFORM_CONFIGS[platform];
    result[platform] = links.find(link => {
      if (link.platform === platform) {
        return true;
      }

      const lowercaseUrl = link.url.toLowerCase();

      return config.keywords.some(keyword => lowercaseUrl.includes(keyword));
    }) || null;
  });

  return result;
}
