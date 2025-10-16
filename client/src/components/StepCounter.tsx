import { Coffee, Plus, Minus } from "lucide-react";
import { CircularProgress } from "./CircularProgress";
import { Button } from "@/components/ui/button";
import logoUrl from "@assets/IMG_20251016_163122_565_1760612495285.jpg";

interface StepCounterProps {
  steps: number;
  goal: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export function StepCounter({ steps, goal, onIncrement, onDecrement }: StepCounterProps) {
  return (
    <div className="flex flex-col items-center justify-center py-8 md:py-12">
      <div className="relative">
        <CircularProgress value={steps} max={goal} size={320} strokeWidth={12}>
          <div className="flex flex-col items-center justify-center gap-4">
            <img
              src={logoUrl}
              alt="Espresso Logo"
              className="w-20 h-20 md:w-24 md:h-24 object-contain"
              data-testid="img-logo"
            />
            <div className="flex flex-col items-center gap-1">
              <div
                className="font-display font-bold text-7xl md:text-8xl bg-gradient-to-br from-primary to-chart-3 bg-clip-text text-transparent"
                data-testid="text-step-count"
              >
                {steps.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground font-medium" data-testid="text-goal">
                of {goal.toLocaleString()} steps
              </div>
            </div>
          </div>
        </CircularProgress>

        <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 flex items-center gap-4">
          <Button
            size="icon"
            variant="secondary"
            className="h-16 w-16 md:h-20 md:w-20 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95"
            onClick={onDecrement}
            disabled={steps === 0}
            data-testid="button-decrement"
          >
            <Coffee className="h-7 w-7 md:h-8 md:w-8" />
          </Button>
          <Button
            size="icon"
            className="h-16 w-16 md:h-20 md:w-20 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95"
            onClick={onIncrement}
            data-testid="button-increment"
          >
            <Plus className="h-7 w-7 md:h-8 md:w-8" />
          </Button>
        </div>
      </div>
    </div>
  );
}
