import { useState, useEffect } from "react";
import { createFallbackImage } from "../../utils/formatPrix";

export default function SafeImage({ src, alt = "Produit artisanal", className = "", ...rest }) {
  const [imgSrc, setImgSrc] = useState(src || createFallbackImage(alt));

  useEffect(() => {
    setImgSrc(src || createFallbackImage(alt));
  }, [src, alt]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        setImgSrc(createFallbackImage(alt));
      }}
      {...rest}
    />
  );
}
