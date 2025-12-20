
'use client';

import { useState, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from '../ui/textarea';
import { createBook, updateBook } from '@/lib/data-service';
import type { Book } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';

type FormValues = {
    title: string;
    author: string;
    description: string;
    cover?: FileList;
    audio?: FileList;
    durationSec: number;
};

type BookFormProps = {
    bookToEdit?: Book | null;
    onSuccess: () => void;
    onCancel?: () => void;
};

export function BookForm({ bookToEdit, onSuccess, onCancel }: BookFormProps) {
    const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<FormValues>();
    const { toast } = useToast();

    useEffect(() => {
        if (bookToEdit) {
            setValue('title', bookToEdit.title);
            setValue('author', bookToEdit.author);
            setValue('description', bookToEdit.synopsis);
            setValue('durationSec', bookToEdit.durationMinutes * 60);
        } else {
            reset();
        }
    }, [bookToEdit, setValue, reset]);

    const onSubmit: SubmitHandler<FormValues> = async (data) => {
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('author', data.author);
        formData.append('description', data.description);
        formData.append('durationSec', data.durationSec.toString());
        
        if (data.cover && data.cover.length > 0) {
            formData.append('cover', data.cover[0]);
        }
        
        // PocketBase doesn't have an audio file field in the schema provided
        // if (data.audio && data.audio.length > 0) {
        //     formData.append('audio', data.audio[0]);
        // }

        try {
            if (bookToEdit) {
                await updateBook(bookToEdit.id, formData);
                toast({
                    title: "Sucesso!",
                    description: "Livro atualizado com sucesso.",
                });
            } else {
                await createBook(formData);
                 toast({
                    title: "Sucesso!",
                    description: "Novo livro adicionado à biblioteca.",
                });
            }
            reset();
            onSuccess();
        } catch (error) {
            console.error(error);
            toast({
                title: "Erro!",
                description: `Não foi possível ${bookToEdit ? 'atualizar' : 'criar'} o livro.`,
                variant: 'destructive',
            });
        }
    };
    
    const formContent = (
         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="book-title">Título</Label>
                    <Input id="book-title" placeholder="Duna" {...register("title", { required: "Título é obrigatório" })} />
                     {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="book-author">Autor</Label>
                    <Input id="book-author" placeholder="Frank Herbert" {...register("author", { required: "Autor é obrigatório" })} />
                    {errors.author && <p className="text-sm text-destructive">{errors.author.message}</p>}
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="book-description">Descrição (Sinopse)</Label>
                <Textarea id="book-description" placeholder="Uma aventura épica em um planeta deserto..." {...register("description", { required: "Descrição é obrigatória" })} />
                 {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="book-cover">Capa do Livro (Arquivo)</Label>
                    <Input id="book-cover" type="file" accept="image/*" {...register("cover", { required: !bookToEdit })} />
                    {!bookToEdit && errors.cover && <p className="text-sm text-destructive">A capa é obrigatória para novos livros</p>}
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="book-duration">Duração (em segundos)</Label>
                    <Input id="book-duration" type="number" placeholder="21600" {...register("durationSec", { required: "Duração é obrigatória", valueAsNumber: true })} />
                    {errors.durationSec && <p className="text-sm text-destructive">{errors.durationSec.message}</p>}
                </div>
            </div>
            
            {bookToEdit ? (
                 <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
                    </DialogClose>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Salvar Alterações
                    </Button>
                </DialogFooter>
            ) : (
                 <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Adicionar Livro
                </Button>
            )}
        </form>
    );

    if (bookToEdit) {
        return (
            <Dialog open={!!bookToEdit} onOpenChange={(open) => !open && onCancel?.()}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Editar Livro</DialogTitle>
                        <DialogDescription>
                            Modifique as informações do livro abaixo.
                        </DialogDescription>
                    </DialogHeader>
                    {formContent}
                </DialogContent>
            </Dialog>
        )
    }

    return formContent;
}
