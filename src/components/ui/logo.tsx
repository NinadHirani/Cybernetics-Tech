import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  showText?: boolean;
}

// Local wordmark for the review build. Do not fetch a remote logo whose
// permission and availability have not been independently confirmed.
export const Logo = ({ className, iconClassName, textClassName, showText = true }: LogoProps) => (
  <div className={cn("flex items-center gap-2", className)} aria-label="Cybernetics Tech">
    <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-md border border-primary/40 bg-primary/10 text-sm font-bold text-primary", iconClassName)} aria-hidden="true">CT</span>
    {showText && <span className={cn("text-sm font-semibold leading-tight text-white", textClassName)}>Cybernetics<br/>Tech</span>}
  </div>
);
