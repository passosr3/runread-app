'use client';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { format, startOfMonth, eachDayOfInterval, getDay, isSameDay, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useState, useEffect } from "react";

type HabitChartProps = {
  runHistory: { date: string, distance: number }[];
};

export default function HabitChart({ runHistory }: HabitChartProps) {
  const [clientDate, setClientDate] = useState<Date | null>(null);

  useEffect(() => {
    setClientDate(new Date());
  }, []);

  if (!clientDate) {
    // Render a placeholder or null on the server and initial client render
    const skeletonDays = Array.from({ length: 35 });
     return (
        <div>
            <div className="flex justify-between items-center mb-2">
                <div className="h-6 w-24 bg-muted rounded-md animate-pulse" />
            </div>
            <div className="grid grid-cols-7 gap-1.5">
                {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
                    <div key={day} className="text-xs text-center text-muted-foreground">{day}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-1.5 mt-2">
                {skeletonDays.map((_, index) => (
                    <div key={`skeleton-${index}`} className="w-full aspect-square bg-muted/20 rounded-md" />
                ))}
            </div>
        </div>
    );
  }

  const today = clientDate;
  const startOfThisMonth = startOfMonth(today);

  const daysInMonth = eachDayOfInterval({
    start: startOfThisMonth,
    end: today,
  });

  const firstDayOfMonth = getDay(startOfThisMonth);
  const emptyDays = Array.from({ length: firstDayOfMonth });

  const runsByDate = new Map<string, number>();
  runHistory.forEach(run => {
    const runDate = parseISO(run.date).toDateString();
    const currentDistance = runsByDate.get(runDate) || 0;
    runsByDate.set(runDate, currentDistance + run.distance);
  });
  
  const getIntensityClass = (distance: number | undefined) => {
    if (!distance || distance <= 0) return "bg-muted/20";
    if (distance <= 3) return "bg-primary/20";
    if (distance <= 7) return "bg-primary/40";
    if (distance <= 12) return "bg-primary/60";
    return "bg-primary/80";
  };
  
  return (
    <TooltipProvider>
      <div>
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-semibold capitalize">{format(today, 'MMMM yyyy', { locale: ptBR })}</h4>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
            <div key={day} className="text-xs text-center text-muted-foreground">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5 mt-2">
          {emptyDays.map((_, index) => (
            <div key={`empty-${index}`} className="w-full aspect-square" />
          ))}
          {daysInMonth.map((day) => {
            const distance = runsByDate.get(day.toDateString());
            return (
              <Tooltip key={day.toString()}>
                <TooltipTrigger>
                  <div
                    className={cn(
                      "w-full aspect-square rounded-md",
                      getIntensityClass(distance),
                      isSameDay(day, today) && "ring-2 ring-primary ring-offset-2 ring-offset-background"
                    )}
                  />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{format(day, "d 'de' MMMM 'de' yyyy", { locale: ptBR })}</p>
                  {distance !== undefined && <p>Correu {distance.toFixed(1)} km</p>}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    </TooltipProvider>
  );
}
