'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/auth-context";
import { Apple, LogOut, Save } from "lucide-react";
import { useRouter } from "next/navigation";


export default function ProfilePage() {
    const { user, logout } = useAuth();
    const router = useRouter();

    if (!user) {
        return null; // Or a loading spinner
    }

    const handleLogout = () => {
        logout();
        router.push('/login');
    }
    
    const StravaIcon = () => (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500"><title>Strava</title><path d="M15.387 17.944l-3.956 7.912h-2.26l6.216-12.432-3.956-7.912h2.26l3.956 7.912zM8.613 0l-6.216 12.432h2.26l3.956-7.912-2.26-4.52z"/></svg>
    )
    
    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Perfil & Configurações</h1>
                    <p className="text-muted-foreground">Gerencie sua conta e preferências.</p>
                </div>
                <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h2 className="text-xl font-semibold">{user.name}</h2>
                        <p className="text-sm text-muted-foreground">Corredor Nível 5</p>
                    </div>
                </div>
            </header>

            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="profile">Perfil</TabsTrigger>
                    <TabsTrigger value="goals">Metas</TabsTrigger>
                    <TabsTrigger value="integrations">Integrações</TabsTrigger>
                </TabsList>
                <TabsContent value="profile" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informações Pessoais</CardTitle>
                            <CardDescription>Atualize seus dados pessoais aqui.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="space-y-2">
                                <Label htmlFor="name">Nome</Label>
                                <Input id="name" defaultValue={user.name} />
                            </div>
                             <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="weight">Peso (kg)</Label>
                                    <Input id="weight" defaultValue={user.weight_kg || ""} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="height">Altura (cm)</Label>
                                    <Input id="height" defaultValue={user.height_cm || ""} />
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button>
                                    <Save className="mr-2 h-4 w-4" />
                                    Salvar Alterações
                                </Button>
                                 <Button variant="destructive" onClick={handleLogout}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Sair
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="goals" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Metas Semanais</CardTitle>
                            <CardDescription>Defina suas metas semanais de corrida e leitura para se manter motivado.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="km-goal">Meta de Quilômetros</Label>
                                <Input id="km-goal" type="number" defaultValue="40" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="book-goal">Meta de Livros</Label>
                                <Input id="book-goal" type="number" defaultValue="1" />
                            </div>
                             <Button>
                                <Save className="mr-2 h-4 w-4" />
                                Salvar Metas
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="integrations" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Integrações de Apps</CardTitle>
                            <CardDescription>Conecte-se com seus aplicativos de fitness favoritos para sincronizar seus dados de corrida.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Card className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <StravaIcon />
                                    <p className="font-semibold">Strava</p>
                                </div>
                                <Switch id="strava-switch" />
                            </Card>
                            <Card className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Apple className="h-6 w-6"/>
                                    <p className="font-semibold">Apple Health</p>
                                </div>
                                <Switch id="apple-health-switch" defaultChecked />
                            </Card>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
