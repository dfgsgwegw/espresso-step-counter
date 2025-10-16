import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Target } from "lucide-react";

interface GoalSettingProps {
  currentGoal: number;
  onGoalChange: (goal: number) => void;
}

const GOAL_PRESETS = [
  { value: 5000, label: "Espresso Shot" },
  { value: 10000, label: "Grande" },
  { value: 15000, label: "Venti" },
  { value: 20000, label: "Trenta" },
];

export function GoalSetting({ currentGoal, onGoalChange }: GoalSettingProps) {
  const [tempGoal, setTempGoal] = useState(currentGoal);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    onGoalChange(tempGoal);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempGoal(currentGoal);
    setIsEditing(false);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Target className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="text-xl">Daily Goal</CardTitle>
        </div>
        {!isEditing && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(true)}
            data-testid="button-edit-goal"
          >
            Adjust
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {isEditing ? (
          <>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Target Steps</span>
                <span className="font-display font-bold text-2xl" data-testid="text-temp-goal">
                  {tempGoal.toLocaleString()}
                </span>
              </div>
              <Slider
                value={[tempGoal]}
                onValueChange={([value]) => setTempGoal(value)}
                min={1000}
                max={30000}
                step={500}
                className="w-full"
                data-testid="slider-goal"
              />
            </div>

            <div className="space-y-3">
              <span className="text-sm font-medium text-muted-foreground">Quick Presets</span>
              <div className="flex flex-wrap gap-2">
                {GOAL_PRESETS.map((preset) => (
                  <Badge
                    key={preset.value}
                    variant={tempGoal === preset.value ? "default" : "outline"}
                    className="cursor-pointer hover-elevate active-elevate-2 px-4 py-2"
                    onClick={() => setTempGoal(preset.value)}
                    data-testid={`badge-preset-${preset.value}`}
                  >
                    {preset.label} ({preset.value.toLocaleString()})
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleSave} className="flex-1" data-testid="button-save-goal">
                Save Goal
              </Button>
              <Button
                variant="outline"
                onClick={handleCancel}
                className="flex-1"
                data-testid="button-cancel-goal"
              >
                Cancel
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="font-display font-bold text-4xl mb-2" data-testid="text-current-goal">
              {currentGoal.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">
              {GOAL_PRESETS.find((p) => p.value === currentGoal)?.label || "Custom Goal"}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
