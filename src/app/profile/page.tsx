'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/auth-context";
import { Apple, Loader2, LogOut, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { updateUserProfile } from "@/lib/data-service";
import { useToast } from "@/hooks/use-toast";


export default function ProfilePage() {
    const { user, logout, refreshUser } = useAuth();
    const router = useRouter();
    const { toast } = useToast();

    const [name, setName] = useState(user?.name || "");
    const [weight, setWeight] = useState(user?.weight_kg || "");
    const [height, setHeight] = useState(user?.height_cm || "");
    const [isSaving, setIsSaving] = useState(false);

    if (!user) {
        return null; // Or a loading spinner
    }

    const handleLogout = () => {
        logout();
        router.push('/login');
    }

    const handleSaveProfile = async () => {
        setIsSaving(true);
        try {
            const dataToUpdate: { name?: string; weight_kg?: number; height_cm?: number } = {};
            if (name !== user.name) dataToUpdate.name = name;
            if (Number(weight) !== user.weight_kg) dataToUpdate.weight_kg = Number(weight);
            if (Number(height) !== user.height_cm) dataToUpdate.height_cm = Number(height);
            
            if (Object.keys(dataToUpdate).length > 0) {
                await updateUserProfile(user.id, dataToUpdate);
                await refreshUser(); // Refresh user data from context
                toast({
                    title: "Sucesso!",
                    description: "Seu perfil foi atualizado.",
                });
            }
        } catch (error) {
             toast({
                title: "Erro",
                description: "Não foi possível salvar seu perfil. Tente novamente.",
                variant: "destructive"
            });
        } finally {
            setIsSaving(false);
        }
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
                                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                            </div>
                             <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="weight">Peso (kg)</Label>
                                    <Input id="weight" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="height">Altura (cm)</Label>
                                    <Input id="height" type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button onClick={handleSaveProfile} disabled={isSaving}>
                                    {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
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
