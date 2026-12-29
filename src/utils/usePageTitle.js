import { useEffect } from "react";

export function usePageTitle(titre) {
  useEffect(() => {
    document.title = titre ? `${titre} — ShopLite` : "ShopLite — Artisanat marocain en ligne";
  }, [titre]);
}
