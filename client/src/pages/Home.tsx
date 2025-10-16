import { useState, useEffect, useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { StepCounter } from "@/components/StepCounter";
import { StatisticsCard } from "@/components/StatisticsCard";
import { GoalSetting } from "@/components/GoalSetting";
import { StepHistory } from "@/components/StepHistory";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useToast } from "@/hooks/use-toast";
import { useStepDetection } from "@/hooks/useStepDetection";
import { Calendar, TrendingUp, Award, RotateCcw, Play, Pause } from "lucide-react";
import { StepRecord } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import logoUrl from "@assets/IMG_20251016_163122_565_1760612495285.jpg";

export default function Home() {
  const { toast } = useToast();
  const [celebratedMilestones, setCelebratedMilestones] = useState<Set<number>>(new Set());
  const [shouldAddTwo, setShouldAddTwo] = useState(true);

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const { data: todayRecord, isLoading } = useQuery<StepRecord>({
    queryKey: ["/api/steps/today"],
  });

  const { data: allRecords = [] } = useQuery<StepRecord[]>({
    queryKey: ["/api/steps"],
  });

  const updateStepsMutation = useMutation({
    mutationFn: async (steps: number) => {
      return apiRequest("POST", "/api/steps/update-steps", {
        date: getTodayDate(),
        steps,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/steps/today"] });
      queryClient.invalidateQueries({ queryKey: ["/api/steps"] });
    },
  });

  const updateGoalMutation = useMutation({
    mutationFn: async (goal: number) => {
      return apiRequest("POST", "/api/steps/goal", {
        date: getTodayDate(),
        goal,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/steps/today"] });
      toast({
        title: "Goal Updated",
        description: "Your daily step goal has been updated successfully.",
      });
    },
  });

  const resetStepsMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", "/api/steps/update-steps", {
        date: getTodayDate(),
        steps: 0,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/steps/today"] });
      queryClient.invalidateQueries({ queryKey: ["/api/steps"] });
      setCelebratedMilestones(new Set());
      toast({
        title: "Steps Reset",
        description: "Your daily step count has been reset to 0.",
      });
    },
  });

  const currentSteps = todayRecord?.steps || 0;
  const currentGoal = todayRecord?.goal || 10000;

  const handleStepDetected = useCallback(() => {
    const increment = shouldAddTwo ? 2 : 1;
    updateStepsMutation.mutate(currentSteps + increment);
    setShouldAddTwo(!shouldAddTwo);
  }, [currentSteps, updateStepsMutation, shouldAddTwo]);

  const { isActive, hasPermission, startDetection, stopDetection } = useStepDetection({
    onStep: handleStepDetected,
    sensitivity: 0.4,
  });

  const MILESTONES = [
    { steps: 1000, title: "First Sip", description: "You've taken your first 1,000 steps!" },
    { steps: 5000, title: "Morning Brew", description: "Halfway to greatness with 5,000 steps!" },
    { steps: 10000, title: "Full Cup", description: "Amazing! You've reached 10,000 steps!" },
  ];

  useEffect(() => {
    MILESTONES.forEach((milestone) => {
      if (
        currentSteps >= milestone.steps &&
        !celebratedMilestones.has(milestone.steps)
      ) {
        setCelebratedMilestones((prev) => new Set(prev).add(milestone.steps));
        toast({
          title: `🏆 ${milestone.title}`,
          description: milestone.description,
          duration: 5000,
        });
      }
    });
  }, [currentSteps, celebratedMilestones, toast]);

  const handleIncrement = () => {
    updateStepsMutation.mutate(currentSteps + 1);
  };

  const handleDecrement = () => {
    if (currentSteps >= 1) {
      updateStepsMutation.mutate(currentSteps - 1);
    }
  };

  const handleGoalChange = (goal: number) => {
    updateGoalMutation.mutate(goal);
  };

  const calculateWeeklyAverage = () => {
    if (allRecords.length === 0) return 0;
    const last7Days = allRecords.slice(0, 7);
    const total = last7Days.reduce((sum, record) => sum + record.steps, 0);
    return Math.round(total / last7Days.length);
  };

  const calculateTotalSteps = () => {
    return allRecords.reduce((sum, record) => sum + record.steps, 0);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <img src={logoUrl} alt="Espresso Logo" className="w-24 h-24 animate-pulse" />
          <p className="text-muted-foreground">Loading your steps...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoUrl} alt="Espresso Logo" className="w-10 h-10" />
            <div>
              <h1 className="font-display font-bold text-xl md:text-2xl">
                Espresso Step Counter
              </h1>
              <p className="text-xs text-muted-foreground hidden md:block">
                Fuel Your Steps, One Bean at a Time
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={isActive ? "default" : "outline"}
              size="icon"
              className="rounded-full"
              onClick={isActive ? stopDetection : startDetection}
              data-testid="button-auto-detect"
            >
              {isActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  data-testid="button-reset"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset Today's Steps?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will reset your step count to 0 for today. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel data-testid="button-cancel-reset">Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => resetStepsMutation.mutate()}
                    data-testid="button-confirm-reset"
                  >
                    Reset
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 md:px-8 py-8 md:py-12">
        <div className="space-y-12">
          <section>
            <StepCounter
              steps={currentSteps}
              goal={currentGoal}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
            />
            {isActive && (
              <div className="flex items-center justify-center gap-2 mt-4 text-sm text-primary animate-pulse" data-testid="text-auto-detect-active">
                <Play className="h-4 w-4" />
                <span>Auto-detecting steps while you walk...</span>
              </div>
            )}
            {hasPermission === false && (
              <div className="flex items-center justify-center gap-2 mt-4 text-sm text-destructive" data-testid="text-permission-denied">
                <span>Motion sensor permission denied. Please enable it in your browser settings.</span>
              </div>
            )}
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatisticsCard
              icon={Calendar}
              label="Today's Steps"
              value={currentSteps}
              delay={0}
            />
            <StatisticsCard
              icon={TrendingUp}
              label="Weekly Average"
              value={calculateWeeklyAverage()}
              delay={100}
            />
            <StatisticsCard
              icon={Award}
              label="Total Lifetime"
              value={calculateTotalSteps()}
              delay={200}
            />
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GoalSetting currentGoal={currentGoal} onGoalChange={handleGoalChange} />
            <StepHistory records={allRecords} />
          </section>
        </div>
      </main>

      <footer className="border-t mt-16 py-8">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center text-sm text-muted-foreground">
          <p>Made with ☕ by Espresso Step Counter</p>
        </div>
      </footer>
    </div>
  );
}
