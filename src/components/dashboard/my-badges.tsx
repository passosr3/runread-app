import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { user, badges as allBadges } from "@/lib/data";
import { Award } from "lucide-react";

export default function MyBadges() {
    const earnedBadges = user.badges.map(badgeId => allBadges.find(b => b.id === badgeId)).filter(Boolean);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    Meus Emblemas
                </CardTitle>
            </CardHeader>
            <CardContent>
                <TooltipProvider>
                    <div className="flex flex-wrap gap-4">
                        {earnedBadges.map(badge => {
                            if (!badge) return null;
                            const Icon = badge.icon;
                            return (
                                <Tooltip key={badge.id}>
                                    <TooltipTrigger>
                                        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center border-2 border-accent/50 hover:border-accent transition-colors">
                                            <Icon className="h-6 w-6 text-accent" />
                                        </div>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>{badge.name}</p>
                                    </TooltipContent>
                                </Tooltip>
                            )
                        })}
                    </div>
                </TooltipProvider>
            </CardContent>
        </Card>
    )
}
