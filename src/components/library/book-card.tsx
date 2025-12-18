import { Card, CardContent } from "@/components/ui/card";
import type { Book } from "@/lib/types";
import Image from 'next/image';
import Link from 'next/link';

type BookCardProps = {
    book: Book;
};

export default function BookCard({ book }: BookCardProps) {
    return (
        <Link href={`/library/${book.id}`}>
            <Card className="overflow-hidden h-full group transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-0">
                    <div className="aspect-[2/3] relative">
                        <Image
                            src={book.coverImageUrl}
                            alt={book.title}
                            fill
                            className="object-cover"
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
