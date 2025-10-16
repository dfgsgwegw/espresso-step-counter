import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Trophy, TrendingUp } from "lucide-react";
import { StepRecord } from "@shared/schema";
import { format, parseISO } from "date-fns";

interface StepHistoryProps {
  records: StepRecord[];
}

export function StepHistory({ records }: StepHistoryProps) {
  const sortedRecords = [...records].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  ).slice(0, 7);

  const getStatusColor = (steps: number, goal: number) => {
    const percentage = (steps / goal) * 100;
    if (percentage >= 100) return "default";
    if (percentage >= 80) return "secondary";
    return "outline";
  };

  const getStatusIcon = (steps: number, goal: number) => {
    if (steps >= goal) return <Trophy className="h-4 w-4" />;
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Calendar className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="text-xl">Recent Activity</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {sortedRecords.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <TrendingUp className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p>No step history yet. Start tracking!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedRecords.map((record, index) => {
              const date = parseISO(record.date);
              const percentage = Math.round((record.steps / record.goal) * 100);
              
              return (
                <div
                  key={record.id}
                  className="flex items-center justify-between p-4 rounded-lg border bg-card hover-elevate transition-all"
                  style={{ animationDelay: `${index * 50}ms` }}
                  data-testid={`history-item-${record.date}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">
                        {format(date, "MMM d")}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {format(date, "EEEE")}
                      </span>
                    </div>
                    <div className="h-10 w-px bg-border" />
                    <div className="flex flex-col">
                      <span className="font-display font-bold text-xl" data-testid={`steps-${record.date}`}>
                        {record.steps.toLocaleString()}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        of {record.goal.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={getStatusColor(record.steps, record.goal)}
                      className="gap-1"
                      data-testid={`status-${record.date}`}
                    >
                      {getStatusIcon(record.steps, record.goal)}
                      {percentage}%
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
