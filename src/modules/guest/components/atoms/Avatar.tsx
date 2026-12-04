interface AvatarProps {
    src: string;
    alt: string;
    className?: string;
}

export default function Avatar({ src, alt, className }: AvatarProps) {
  return (
    <div className={className}>
      <img src={src} alt={alt} />
    </div>
  )
}
