import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, BrainCircuit, Dumbbell, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import placeholderImages from '@/lib/placeholder-images.json'

const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'hero-runner');

const features = [
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: "Vast Audiobook Library",
    description: "Explore a rich catalog of audiobooks across all genres. Your next favorite story is waiting to be your running partner."
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: "AI-Powered Pace Estimator",
    description: "Our smart AI calculates exactly how far or how long you need to run to complete your book, tailored to your personal pace."
  },
  {
    icon: <Dumbbell className="h-8 w-8 text-primary" />,
    title: "Seamless Progress Sync",
    description: "Pick up right where you left off. Your running and listening progress is automatically saved and synced."
  },
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    title: "Engaging Challenges",
    description: "Join thematic challenges, complete book series, and earn exclusive badges to showcase on your profile."
  }
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <Dumbbell className="h-6 w-6 text-primary" />
          <span className="ml-2 text-xl font-headline font-bold">RunWise Audio</span>
        </Link>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt="Runner"
              fill
              className="object-cover object-center z-0 opacity-20"
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-primary">
                    Convert Your Miles into Pages
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    RunWise Audio transforms every run into a productive reading session. Listen to captivating audiobooks, track your progress, and turn your fitness journey into a literary adventure.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link
                    href="/dashboard"
                  >
                    <Button size="lg" className="w-full min-[400px]:w-auto">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-muted-foreground">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Finish Books While You Run</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our app is designed to make your runs more engaging and productive. Here’s how we do it.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2 mt-12">
              {features.map((feature, index) => (
                <Card key={index} className="bg-background/50 border-0 shadow-lg hover:bg-background transition-colors">
                  <CardContent className="p-6">
                    <div className="grid gap-4">
                      <div className="flex items-center gap-4">
                        {feature.icon}
                        <h3 className="text-xl font-bold font-headline">{feature.title}</h3>
                      </div>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 RunWise Audio. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  )
}
