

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
    cover: FileList;
    audioFiles: FileList;
    durationSec: number;
};

type BookFormProps = {
    bookToEdit?: Book | null;
    onSuccess: () => void;
    onCancel?: () => void;
};

export function BookForm({ bookToEdit, onSuccess, onCancel }: BookFormProps) {
    const { register, handleSubmit, reset, setValue, watch, formState: { errors, isSubmitting } } = useForm<FormValues>();
    const { toast } = useToast();
    const [isCalculating, setIsCalculating] = useState(false);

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
    
    const handleAudioChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) {
            if (!bookToEdit) setValue('durationSec', 0);
            return;
        }

        setIsCalculating(true);
        let totalDuration = 0;
        
        const durationPromises = Array.from(files).map(file => {
            return new Promise<number>((resolve, reject) => {
                const audio = document.createElement('audio');
                audio.src = URL.createObjectURL(file);
                audio.onloadedmetadata = () => {
                    resolve(audio.duration);
                    URL.revokeObjectURL(audio.src);
                };
                audio.onerror = (e) => {
                    reject(`Erro ao ler o arquivo: ${file.name}`);
                    URL.revokeObjectURL(audio.src);
                }
            });
        });

        try {
            const durations = await Promise.all(durationPromises);
            totalDuration = durations.reduce((sum, duration) => sum + duration, 0);
            setValue('durationSec', Math.round(totalDuration));
        } catch (error) {
            console.error(error);
            toast({
                title: "Erro ao processar áudio",
                description: "Não foi possível calcular a duração de um dos arquivos.",
                variant: 'destructive',
            });
        } finally {
            setIsCalculating(false);
        }
    }

    const onSubmit: SubmitHandler<FormValues> = async (data) => {
        const textData = {
            title: data.title,
            author: data.author,
            description: data.description,
            durationSec: data.durationSec || 0,
        };

        const fileData = new FormData();
        let hasFiles = false;

        if (data.cover && data.cover.length > 0) {
            fileData.append('cover', data.cover[0]);
            hasFiles = true;
        }

        if (data.audioFiles && data.audioFiles.length > 0) {
            for (const file of Array.from(data.audioFiles)) {
                fileData.append('audioFiles', file);
            }
            hasFiles = true;
        }

        try {
            if (bookToEdit) {
                // Se estamos editando, atualizamos primeiro os textos
                await updateBook(bookToEdit.id, textData);
                // Se houver novos arquivos, atualizamos o registro com eles
                if (hasFiles) {
                    await updateBook(bookToEdit.id, fileData);
                }
                toast({
                    title: "Sucesso!",
                    description: "Livro atualizado com sucesso.",
                });
            } else {
                // Se estamos criando, precisamos dos arquivos
                if (!data.cover[0]) {
                     toast({
                        title: "Campo obrigatório",
                        description: "A imagem de capa é obrigatória para criar um novo livro.",
                        variant: 'destructive',
                    });
                    return;
                }
                await createBook(textData, fileData);
                 toast({
                    title: "Sucesso!",
                    description: "Novo livro adicionado à biblioteca.",
                });
            }
            reset();
            onSuccess();
        } catch (error: any) {
            let errorMessage = `Não foi possível ${bookToEdit ? 'atualizar' : 'criar'} o livro.`;
            // Log detalhado do erro
            console.error("----------- DETAILED POCKETBASE ERROR -----------");
            console.error("Error during form submission:", error);
            if (error && typeof error === 'object' && 'response' in error) {
                console.error("PocketBase Response:", error.response);
                errorMessage += ` Detalhes: ${JSON.stringify(error.response?.data || 'Nenhuma informação adicional.')}`;
            }
            console.error("----------- END DETAILED POCKETBASE ERROR -----------");

            toast({
                title: "Erro no Envio!",
                description: errorMessage,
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
                <Label htmlFor="book-description">Sinopse</Label>
                <Textarea id="book-description" placeholder="Uma aventura épica em um planeta deserto..." {...register("description", { required: "Descrição é obrigatória" })} />
                 {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="book-cover">Capa do Livro</Label>
                    <Input id="book-cover" type="file" accept="image/*" {...register("cover", { required: !bookToEdit ? "A capa é obrigatória para novos livros" : false })} />
                    {errors.cover && <p className="text-sm text-destructive">{errors.cover.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="book-audio">Arquivos de Áudio (opcional ao editar)</Label>
                    <Input id="book-audio" type="file" accept="audio/*" multiple {...register("audioFiles")} onChange={handleAudioChange} />
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="book-duration">Duração (em segundos)</Label>
                <div className="relative">
                    <Input id="book-duration" type="number" placeholder="Calculado automaticamente..." {...register("durationSec", { valueAsNumber: true })} readOnly={isCalculating || (watch('audioFiles') && watch('audioFiles')?.length > 0)} />
                    {isCalculating && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin" />}
                </div>
            </div>
            
            {bookToEdit ? (
                 <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
                    </DialogClose>
                    <Button type="submit" disabled={isSubmitting || isCalculating}>
                        {(isSubmitting || isCalculating) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Salvar Alterações
                    </Button>
                </DialogFooter>
            ) : (
                 <Button type="submit" disabled={isSubmitting || isCalculating}>
                    {(isSubmitting || isCalculating) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Adicionar Livro
                </Button>
            )}
        </form>
    );

    if (bookToEdit) {
        return (
            <Dialog open={!!bookToEdit} onOpenChange={(open) => !open && onCancel?.()}>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Editar Livro</DialogTitle>
                        <DialogDescription>
                            Modifique as informações do livro abaixo. Deixar os campos de arquivo vazios manterá os arquivos existentes.
                        </DialogDescription>
                    </DialogHeader>
                    {formContent}
                </DialogContent>
            </Dialog>
        )
    }

    return formContent;
}
