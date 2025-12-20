
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookPlus, Brush, ShieldPlus, Trophy, UserCog } from "lucide-react"
import { AdminBookManager } from "@/components/admin/admin-book-manager";
import { AdminCustomizationManager } from "@/components/admin/admin-customization-manager";


export default function AdminPage() {
    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold font-headline">Painel de Administração</h1>
                <p className="text-muted-foreground">Gerencie o conteúdo e os usuários do RunRead.</p>
            </header>

            <Tabs defaultValue="books">
                <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="books">Livros</TabsTrigger>
                    <TabsTrigger value="challenges">Desafios</TabsTrigger>
                    <TabsTrigger value="badges">Emblemas</TabsTrigger>
                    <TabsTrigger value="users">Usuários</TabsTrigger>
                    <TabsTrigger value="customization">Personalização</TabsTrigger>
                </TabsList>

                <TabsContent value="books" className="mt-6">
                    <AdminBookManager />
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
                
                <TabsContent value="customization" className="mt-6">
                    <AdminCustomizationManager />
                </TabsContent>
            </Tabs>
        </div>
    )
}
