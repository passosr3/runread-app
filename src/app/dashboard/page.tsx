import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { user } from "@/lib/data";
import { BookCheck, Calendar, Clock, Gauge, Trophy } from "lucide-react";
import HabitChart from "@/components/dashboard/habit-chart";
import InProgressBooks from "@/components/dashboard/in-progress-books";
import MyBadges from "@/components/dashboard/my-badges";

export default function DashboardPage() {
    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold font-headline">Welcome back, {user.name}!</h1>
                <p className="text-muted-foreground">Here's your progress. Keep up the great work!</p>
            </header>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Books Finished</CardTitle>
                        <BookCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.stats.booksFinished}</div>
                        <p className="text-xs text-muted-foreground">out of 5 in progress</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Kilometers</CardTitle>
                        <Gauge className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.stats.totalKilometers} km</div>
                        <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.stats.totalHours} h</div>
                        <p className="text-xs text-muted-foreground">+12.2% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Average Pace</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.stats.avgPace}</div>
                        <p className="text-xs text-muted-foreground">Your current average</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2">
                                <Calendar className="h-5 w-5 text-primary" />
                                Running Habits
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <HabitChart runHistory={user.runHistory} />
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-8">
                     <InProgressBooks />
                     <MyBadges />
                </div>
            </div>
        </div>
    )
}
