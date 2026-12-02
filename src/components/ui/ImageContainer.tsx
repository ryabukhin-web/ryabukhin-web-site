import Image from 'next/image';
import s from './ImageContainer.module.sass';

type ImageContainerProps = {
  src: string;
  alt?: string;
  priority?: boolean;
  ratio?: string;
  className?: string;
  sizes?: string;
};

export function ImageContainer({src, alt = '', priority = false, ratio, className, sizes = '(max-width: 768px) 100vw, 50vw'}: ImageContainerProps) {
  return (
    <div className={[s['image-container'], className].filter(Boolean).join(' ')} style={ratio ? { aspectRatio: ratio } : undefined}>
      <Image className={s['image-container__image']} src={src} alt={alt} fill sizes={sizes} priority={priority} />
    </div>
  );
}