/// <reference types="vite/client" />

/** Saída do vite-imagetools com o preset `?picture` / `?logo` (ver vite.config.ts) */
interface ImagetoolsPicture {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

declare module '*?picture' {
  const picture: ImagetoolsPicture
  export default picture
}
declare module '*?logo' {
  const picture: ImagetoolsPicture
  export default picture
}
