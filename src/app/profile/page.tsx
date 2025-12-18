import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { user } from "@/lib/data";
import placeholderImages from '@/lib/placeholder-images.json';
import { Apple, Edit, Save } from "lucide-react";

export default function ProfilePage() {
    const userAvatar = placeholderImages.placeholderImages.find(p => p.id === user.avatarImageId);
    
    const StravaIcon = () => (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500"><title>Strava</title><path d="M15.387 17.944l-3.956 7.912h-2.26l6.216-12.432-3.956-7.912h2.26l3.956 7.912zM8.613 0l-6.216 12.432h2.26l3.956-7.912-2.26-4.52z"/></svg>
    )
    
    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Profile & Settings</h1>
                    <p className="text-muted-foreground">Manage your account and preferences.</p>
                </div>
                <div className="flex items-center gap-4">
                    {userAvatar && (
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={userAvatar.imageUrl} alt={user.name} data-ai-hint={userAvatar.imageHint} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    )}
                    <div>
                        <h2 className="text-xl font-semibold">{user.name}</h2>
                        <p className="text-sm text-muted-foreground">Level 5 Runner</p>
                    </div>
                </div>
            </header>

            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="goals">Goals</TabsTrigger>
                    <TabsTrigger value="integrations">Integrations</TabsTrigger>
                </TabsList>
                <TabsContent value="profile" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                            <CardDescription>Update your personal details here.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" defaultValue={user.name} />
                            </div>
                             <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="weight">Weight (kg)</Label>
                                    <Input id="weight" defaultValue="75" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="height">Height (cm)</Label>
                                    <Input id="height" defaultValue="180" />
                                </div>
                            </div>
                            <Button>
                                <Save className="mr-2 h-4 w-4" />
                                Save Changes
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="goals" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Weekly Goals</CardTitle>
                            <CardDescription>Set your weekly running and reading goals to stay motivated.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="km-goal">Kilometer Goal</Label>
                                <Input id="km-goal" type="number" defaultValue="40" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="book-goal">Book Goal</Label>
                                <Input id="book-goal" type="number" defaultValue="1" />
                            </div>
                             <Button>
                                <Save className="mr-2 h-4 w-4" />
                                Save Goals
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="integrations" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>App Integrations</CardTitle>
                            <CardDescription>Connect with your favorite fitness apps to sync your running data.</CardDescription>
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
