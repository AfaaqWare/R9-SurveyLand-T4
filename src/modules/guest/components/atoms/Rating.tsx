import { Star } from "lucide-react";

interface RatingProps {
    value: number;
    className?: string;
}

export default function Rating({ value, className }: RatingProps) {
  return (
    <div className={className}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={i < value ? "text-yellow-400" : "text-gray-300"} />
      ))}
    </div>
  )
}
