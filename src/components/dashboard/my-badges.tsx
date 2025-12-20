import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Award } from "lucide-react";
import type { User } from "@/lib/types";
import Image from "next/image";

export default function MyBadges({ user }: { user: User }) {
    const earnedBadges = user.badges;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    Meus Emblemas
                </CardTitle>
            </CardHeader>
            <CardContent>
                 {earnedBadges.length === 0 ? (
                    <p className="text-muted-foreground text-sm">Nenhum emblema ganho ainda. Complete desafios para ganhar!</p>
                ) : (
                    <TooltipProvider>
                        <div className="flex flex-wrap gap-4">
                            {earnedBadges.map(badge => {
                                if (!badge) return null;
                                return (
                                    <Tooltip key={badge.id}>
                                        <TooltipTrigger>
                                            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center border-2 border-accent/50 hover:border-accent transition-colors">
                                                <Image src={badge.iconUrl} alt={badge.name} width={24} height={24} className="h-6 w-6 text-accent" />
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
                )}
            </CardContent>
        </Card>
    )
}
