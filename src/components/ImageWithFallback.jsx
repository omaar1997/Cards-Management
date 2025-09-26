import React, { useState } from "react";

export default function ImageWithFallback({ src, alt, className }) {
  const [loading, setLoading] = useState(Boolean(src));
  const [err, setErr] = useState(false);

  const fallback = "https://picsum.photos/600/400?grayscale&blur=2";

  if (!src) return <img src={fallback} alt={alt} className={className} />;

  return (
    <div className={`relative ${className}`}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          Loading image...
        </div>
      )}
      <img
        src={err ? fallback : src}
        alt={alt}
        className={`w-full h-full object-cover ${loading ? "opacity-0" : ""}`}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setErr(true);
        }}
      />
    </div>
  );
}
