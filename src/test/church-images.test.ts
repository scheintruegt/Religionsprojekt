import { describe, expect, it } from "vitest";
import { folien } from "@/lib/epochen";

describe("Church images on external hosting", () => {
  it("keeps all twelve images on the reachable image host instead of the Cloudflare app host", () => {
    const bilder = folien.flatMap((folie) => folie.bilder);
    expect(bilder).toHaveLength(12);
    for (const bild of bilder) {
      const url = new URL(bild.src);
      expect(url.origin).toBe("https://epochen22.lovable.app");
      expect(url.pathname).toMatch(/^\/__l5e\/assets-v1\//);
    }
  });
});