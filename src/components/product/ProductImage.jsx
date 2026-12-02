import { useEffect, useState } from "react";

export default function ProductImage({ src, alt, type = "clothes", className = "" }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  if (failed) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <span aria-hidden="true">{type === "shoes" ? "👟" : "👕"}</span>
        <small>Photo unavailable</small>
      </div>
    );
  }

  return (
    <img
      className={`${className}${loaded ? " image-loaded" : " image-loading"}`}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
    />
  );
}