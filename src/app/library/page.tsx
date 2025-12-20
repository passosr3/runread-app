'use client'

import { Input } from "@/components/ui/input";
import { getBooks } from "@/lib/data-service";
import { Search } from "lucide-react";
import BookCard from "@/components/library/book-card";
import { useEffect, useState } from "react";
import type { Book } from "@/lib/types";
import { useAuth } from "@/contexts/auth-context";

export default function LibraryPage() {
    const { user } = useAuth();
    const [books, setBooks] = useState<Book[]>([]);

    useEffect(() => {
        async function loadBooks() {
            const fetchedBooks = await getBooks();
            setBooks(fetchedBooks);
        }
        loadBooks();
    }, []);

    const userProgress = user?.progress || [];

    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
             <header>
                <h1 className="text-3xl font-bold font-headline">Biblioteca de Audiolivros</h1>
                <p className="text-muted-foreground">Encontre sua próxima aventura de corrida.</p>
            </header>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Buscar por livros, autores, gêneros..." className="pl-10" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
                {books.map(book => {
                    const progress = userProgress.find(p => p.book?.id === book.id);
                    return (
                        <BookCard key={book.id} book={book} progress={progress} />
                    )
                })}
            </div>
        </div>
    )
}
