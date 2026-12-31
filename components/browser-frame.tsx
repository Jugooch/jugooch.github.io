import Image from 'next/image';
import type { Project } from '@/lib/site';

export function BrowserFrame({ image }: { image: Project['image'] }) {
  return (
    <figure className="project-frame">
      <picture className="block h-full w-full">
        <source
          type="image/webp"
          srcSet={[480, 640, 800, image.width].map((width) => {
            const src = width === image.width ? image.src : image.src.replace('.webp', `-${width}.webp`);
            return `${src} ${width}w`;
          }).join(', ')}
          sizes="(min-width: 1280px) 544px, (min-width: 768px) 42.5vw, 91vw"
        />
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="h-full w-full object-cover"
        />
      </picture>
    </figure>
  );
}
