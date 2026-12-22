/// <reference types="vite/client" />

declare module 'virtual:site-registry' {
  const works: {
    id: string;
    type: string;
    title: string;
    description: string;
    label: string;
    href: string;
    image: string;
    imageAlt: string;
    scrollImage: string | null;
  }[];
  export default works;
}
