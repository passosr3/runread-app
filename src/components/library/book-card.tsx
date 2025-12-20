import { Card, CardContent } from "@/components/ui/card";
import type { Book, UserProgress } from "@/lib/types";
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from "../ui/badge";
import { CheckCircle2, PlayCircle } from "lucide-react";
import { Progress } from "../ui/progress";

type BookCardProps = {
    book: Book;
    progress?: UserProgress;
};

export default function BookCard({ book, progress }: BookCardProps) {
    const percent = progress?.progressPercent || 0;
    const roundedPercent = Math.ceil(percent);
    
    const getStatusBadge = () => {
        if (percent >= 100) {
            return (
                <Badge variant="secondary" className="absolute top-2 right-2 z-20 bg-green-500/20 text-green-300 border-green-500/30">
                    <CheckCircle2 className="mr-1.5 h-3 w-3" />
                    <span className="text-xs">Concluído</span>
                </Badge>
            )
        }
        if (percent > 0) {
             return (
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/50 backdrop-blur-sm z-20">
                     <Progress value={percent} className="h-1.5" />
                     <p className="text-xs text-white/80 mt-1 text-center">{roundedPercent}% Completo</p>
                </div>
            )
        }
        return null
    }

    return (
        <Link href={`/library/${book.id}`}>
            <Card className="overflow-hidden h-full group transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-0">
                    <div className="aspect-[2/3] relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                        {getStatusBadge()}
                        <Image
                            src={book.coverImageUrl}
                            alt={book.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                    <div className="p-3">
                        <h3 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">{book.title}</h3>
                        <p className="text-xs text-muted-foreground truncate">{book.author}</p>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
