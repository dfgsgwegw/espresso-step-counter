import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatisticsCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  delay?: number;
}

export function StatisticsCard({ icon: Icon, label, value, delay = 0 }: StatisticsCardProps) {
  return (
    <Card
      className="opacity-0 animate-in fade-in slide-in-from-bottom-4"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      <CardContent className="p-6 md:p-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">{label}</span>
          </div>
          <div className="font-display font-bold text-3xl md:text-4xl" data-testid={`text-${label.toLowerCase().replace(/\s+/g, '-')}`}>
            {value.toLocaleString()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
