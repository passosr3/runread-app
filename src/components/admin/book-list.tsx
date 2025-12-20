
'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Trash, Edit } from "lucide-react";
import type { Book } from "@/lib/types";
import Image from "next/image";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteBook } from "@/lib/data-service";
import { useToast } from "@/hooks/use-toast";

type BookListProps = {
  books: Book[];
  onEdit: (book: Book) => void;
  onDeleteSuccess: () => void;
};

export function BookList({ books, onEdit, onDeleteSuccess }: BookListProps) {
  const { toast } = useToast();

  const handleDelete = async (id: string) => {
    try {
      await deleteBook(id);
      toast({
        title: "Sucesso!",
        description: "O livro foi excluído.",
      });
      onDeleteSuccess();
    } catch (error) {
      console.error(error);
      toast({
        title: "Erro!",
        description: "Não foi possível excluir o livro.",
        variant: "destructive",
      });
    }
  };

  if (books.length === 0) {
    return <p className="text-muted-foreground text-center">Nenhum livro cadastrado ainda.</p>
  }

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[80px]">Capa</TableHead>
            <TableHead>Título</TableHead>
            <TableHead>Autor</TableHead>
            <TableHead className="w-[120px] text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {books.map((book) => (
            <TableRow key={book.id}>
              <TableCell>
                <Image
                  src={book.coverImageUrl}
                  alt={book.title}
                  width={40}
                  height={60}
                  className="rounded-sm object-cover"
                />
              </TableCell>
              <TableCell className="font-medium">{book.title}</TableCell>
              <TableCell className="text-muted-foreground">{book.author}</TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" onClick={() => onEdit(book)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Esta ação não pode ser desfeita. Isso excluirá permanentemente o livro e todos os dados associados a ele.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDelete(book.id)}
                        className="bg-destructive hover:bg-destructive/90"
                      >
                        Excluir
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
