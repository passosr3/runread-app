'use client';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { format, startOfMonth, eachDayOfInterval, getDay, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

type HabitChartProps = {
  runHistory: { date: string, distance: number }[];
};

export default function HabitChart({ runHistory }: HabitChartProps) {
  const today = new Date();
  const startOfThisMonth = startOfMonth(today);

  const daysInMonth = eachDayOfInterval({
    start: startOfThisMonth,
    end: today,
  });

  const firstDayOfMonth = getDay(startOfThisMonth);
  const emptyDays = Array.from({ length: firstDayOfMonth });

  const runsByDate = new Map(runHistory.map(run => [new Date(run.date).toDateString(), run.distance]));
  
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
                  {distance !== undefined && <p>Correu {distance} km</p>}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    </TooltipProvider>
  );
}
