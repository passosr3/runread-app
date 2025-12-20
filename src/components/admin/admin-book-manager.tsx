
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookPlus, Loader2 } from "lucide-react";
import { BookForm } from './book-form';
import { BookList } from './book-list';
import type { Book } from '@/lib/types';
import { getBooks } from '@/lib/data-service';
import { Separator } from '../ui/separator';

export function AdminBookManager() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingBook, setEditingBook] = useState<Book | null>(null);

    const fetchBooks = async () => {
        setLoading(true);
        const fetchedBooks = await getBooks();
        setBooks(fetchedBooks);
        setLoading(false);
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const handleSuccess = () => {
        fetchBooks();
        setEditingBook(null);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BookPlus />
                        Adicionar Novo Livro
                    </CardTitle>
                    <CardDescription>
                        Preencha as informações para adicionar um novo audiolivro à biblioteca.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <BookForm onSuccess={handleSuccess} />
                </CardContent>
            </Card>

            <Separator />
            
            <Card>
                 <CardHeader>
                    <CardTitle>Livros Cadastrados</CardTitle>
                    <CardDescription>
                        Gerencie os livros existentes na plataforma.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Carregando livros...</span>
                        </div>
                    ) : (
                        <BookList
                            books={books}
                            onEdit={setEditingBook}
                            onDeleteSuccess={fetchBooks}
                        />
                    )}
                </CardContent>
            </Card>
             {editingBook && (
                <BookForm
                    bookToEdit={editingBook}
                    onSuccess={handleSuccess}
                    onCancel={() => setEditingBook(null)}
                />
            )}

        </div>
    );
}
