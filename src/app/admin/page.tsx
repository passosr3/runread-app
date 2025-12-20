import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BookPlus, ShieldPlus, Trophy, UserCog } from "lucide-react"

export default function AdminPage() {
    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold font-headline">Painel de Administração</h1>
                <p className="text-muted-foreground">Gerencie o conteúdo e os usuários do RunRead.</p>
            </header>

            <Tabs defaultValue="books">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="books">Livros</TabsTrigger>
                    <TabsTrigger value="challenges">Desafios</TabsTrigger>
                    <TabsTrigger value="badges">Emblemas</TabsTrigger>
                    <TabsTrigger value="users">Usuários</TabsTrigger>
                </TabsList>

                <TabsContent value="books" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BookPlus />
                                Adicionar Novo Livro
                            </CardTitle>
                            <CardDescription>Preencha as informações para adicionar um novo audiolivro à biblioteca.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="book-title">Título</Label>
                                    <Input id="book-title" placeholder="Duna" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="book-author">Autor</Label>
                                    <Input id="book-author" placeholder="Frank Herbert" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="book-description">Descrição</Label>
                                <Input id="book-description" placeholder="Uma aventura épica em um planeta deserto..." />
                            </div>
                            <div className="grid sm:grid-cols-3 gap-4">
                                 <div className="space-y-2">
                                    <Label htmlFor="book-cover">Capa do Livro (Arquivo)</Label>
                                    <Input id="book-cover" type="file" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="book-audio">Áudio do Livro (Arquivo)</Label>
                                    <Input id="book-audio" type="file" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="book-duration">Duração (em segundos)</Label>
                                    <Input id="book-duration" type="number" placeholder="21600" />
                                </div>
                            </div>
                            <Button>Adicionar Livro</Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="challenges" className="mt-6">
                    <Card>
                        <CardHeader>
                             <CardTitle className="flex items-center gap-2">
                                <Trophy />
                                Criar Novo Desafio
                            </CardTitle>
                            <CardDescription>Crie um novo desafio para engajar os corredores.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <p className="text-sm text-muted-foreground">Funcionalidade de criação de desafios em desenvolvimento.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
                
                <TabsContent value="badges" className="mt-6">
                    <Card>
                        <CardHeader>
                             <CardTitle className="flex items-center gap-2">
                                <ShieldPlus />
                                Adicionar Novo Emblema
                            </CardTitle>
                             <CardDescription>Adicione um novo emblema que pode ser usado como recompensa em desafios.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <p className="text-sm text-muted-foreground">Funcionalidade de criação de emblemas em desenvolvimento.</p>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="users" className="mt-6">
                     <Card>
                        <CardHeader>
                             <CardTitle className="flex items-center gap-2">
                                <UserCog />
                                Gerenciar Usuários
                            </CardTitle>
                             <CardDescription>Visualize e gerencie os usuários cadastrados.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <p className="text-sm text-muted-foreground">Funcionalidade de gerenciamento de usuários em desenvolvimento.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
