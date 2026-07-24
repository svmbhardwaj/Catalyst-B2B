import { cn } from "@/lib/utils";

interface DividerProps {
  className?: string;
}

export default function Divider({ className }: DividerProps) {
  return (
    <hr
      className={cn("w-full border-t border-editorial-clay/50", className)}
      role="separator"
    />
  );
}
