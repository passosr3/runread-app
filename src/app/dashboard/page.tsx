'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookCheck, Clock, Gauge, Trophy } from "lucide-react";
import HabitChart from "@/components/dashboard/habit-chart";
import InProgressBooks from "@/components/dashboard/in-progress-books";
import MyBadges from "@/components/dashboard/my-badges";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";

export default function DashboardPage() {
    const { user } = useAuth();
    
    if (!user) {
        return (
             <div className="p-4 sm:p-6 md:p-8">
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Erro de Conexão</AlertTitle>
                    <AlertDescription>
                        Não foi possível buscar os dados do usuário. Verifique se o servidor do PocketBase está em execução, se as regras de API estão corretas e se você está logado.
                    </AlertDescription>
                </Alert>
            </div>
        )
    }

    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold font-headline">Bem-vindo de volta, {user.name}!</h1>
                <p className="text-muted-foreground">Aqui está o seu progresso. Continue com o ótimo trabalho!</p>
            </header>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Livros Concluídos</CardTitle>
                        <BookCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.stats.booksFinished}</div>
                        <p className="text-xs text-muted-foreground">de {user.stats.booksInProgress} em andamento</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Quilômetros Totais</CardTitle>
                        <Gauge className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.stats.totalKilometers.toFixed(1)} km</div>
                        <p className="text-xs text-muted-foreground">Em todas as corridas</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Horas Totais</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.stats.totalHours.toFixed(1)} h</div>
                        <p className="text-xs text-muted-foreground">Tempo total de corrida</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ritmo Médio</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.stats.avgPace}</div>
                        <p className="text-xs text-muted-foreground">Sua média por km</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2">
                                Hábitos de Corrida
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <HabitChart runHistory={user.runHistory} />
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-8">
                     <InProgressBooks userId={user.id} />
                     <MyBadges user={user} />
                </div>
            </div>
        </div>
    )
}
