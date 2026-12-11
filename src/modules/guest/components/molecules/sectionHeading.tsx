export function SectionHeading({ title, subtitle ,className}: { title: string; subtitle?: string, className?: string }) {
  return (
    <div className={`w-fullflex flex-col items-center justify-center text-center ${className || ''}`}>
      <h2 className="text-blue-dark text-xs sm:text-sm lg:text-lg xl:text-xl font-semibold mb-4"> {title} </h2>
      {subtitle && <p className="text-primary text-sm lg:text-lg">{subtitle}</p>}
    </div>
  )}