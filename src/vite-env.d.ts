/// <reference types="vite/client" />

// Ambient declarations for vite-imagetools query imports
declare module '*&as=picture' {
  const src: {
    sources: Record<string, string>;
    img: { src: string; w: number; h: number };
  };
  export default src;
}

declare module '*?*as=picture*' {
  const src: {
    sources: Record<string, string>;
    img: { src: string; w: number; h: number };
  };
  export default src;
}

declare module '*?*as=metadata*' {
  const src: { src: string; width: number; height: number; format: string };
  export default src;
}

declare module '*&as=url' {
  const src: string;
  export default src;
}

declare module '*?as=url' {
  const src: string;
  export default src;
}

declare module '*?*&as=url' {
  const src: string;
  export default src;
}
