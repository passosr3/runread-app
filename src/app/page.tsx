
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getAppSettings } from "@/lib/data-service";
import { BookOpen, BrainCircuit, Dumbbell, LogIn, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import placeholderImages from '@/lib/placeholder-images.json'

const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'hero-runner');

const features = [
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: "Vasta Biblioteca de Audiolivros",
    description: "Explore um rico catálogo de audiolivros de todos os gêneros. Sua próxima história favorita está esperando para ser sua parceira de corrida."
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: "Estimador de Ritmo Inteligente",
    description: "Nossa calculadora simples estima a distância que você precisa correr para terminar seu livro, com base em um ritmo médio de corrida ou caminhada."
  },
  {
    icon: <Dumbbell className="h-8 w-8 text-primary" />,
    title: "Sincronização de Progresso Contínua",
    description: "Continue de onde parou. Seu progresso de corrida e audição é salvo e sincronizado automaticamente."
  },
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    title: "Desafios Envolventes",
    description: "Participe de desafios temáticos, complete séries de livros e ganhe emblemas exclusivos para exibir em seu perfil."
  }
];

function Logo({ settings }: { settings: any }) {
  const showText = settings?.showLogoText ?? true;
  const logoUrl = settings?.logoUrl;

  return (
    <div className="flex items-center justify-center">
      {logoUrl ? (
          <Image src={logoUrl} alt="RunRead Logo" width={24} height={24} className="h-6 w-6" />
      ) : (
          <Dumbbell className="h-6 w-6 text-primary" />
      )}
      {showText && <span className="ml-2 text-xl font-headline font-bold">RunRead</span>}
    </div>
  )
}

export default async function LandingPage() {
  const settings = await getAppSettings();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <Logo settings={settings} />
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
            <Link href="/login">
                <Button variant="outline">
                    <LogIn className="mr-2 h-4 w-4"/>
                    Entrar
                </Button>
            </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt="Corredor"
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
                    Converta Seus Quilômetros em Páginas
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    RunRead transforma cada corrida em uma sessão de leitura produtiva. Ouça audiolivros cativantes, acompanhe seu progresso e transforme sua jornada fitness em uma aventura literária.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link
                    href="/dashboard"
                  >
                    <Button size="lg" className="w-full min-[400px]:w-auto">
                      Começar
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
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-muted-foreground">Principais Recursos</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Termine Livros Enquanto Corre</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Nosso aplicativo foi projetado para tornar suas corridas mais envolventes e produtivas. Veja como fazemos isso.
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
        <p className="text-xs text-muted-foreground">&copy; 2024 RunRead. Todos os direitos reservados.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Termos de Serviço
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacidade
          </Link>
        </nav>
      </footer>
    </div>
  )
}
