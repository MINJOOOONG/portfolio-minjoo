"use client";

import { useState, useCallback } from "react";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import Image, { type ImageProps } from "next/image";

export function SafeImage(props: ImageProps & { fallbackText?: string }) {
  const { fallbackText, alt, ...rest } = props;
  const { lang } = useLanguage();
  const [failed, setFailed] = useState(false);
  const onError = useCallback(() => setFailed(true), []);

  if (failed) {
    return (
      <div className="pj-image-fallback" aria-label={alt || locale["projects.imageFallback"][lang]}>
        <span className="pj-image-fallback__icon">🖼</span>
        <span className="pj-image-fallback__text">{fallbackText || locale["projects.imageFallback"][lang]}</span>
      </div>
    );
  }

  return <Image {...rest} alt={alt || ""} onError={onError} />;
}
