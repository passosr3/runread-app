
'use client';

import { AppLayout } from "@/components/app-layout";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Loading from "@/app/loading";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldAlert } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user?.adm) {
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return <Loading />;
  }

  if (!user?.adm) {
    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <Alert variant="destructive" className="max-w-md text-center">
                <ShieldAlert className="h-5 w-5" />
                <AlertTitle>Acesso Negado</AlertTitle>
                <AlertDescription>
                    Você não tem permissão para acessar esta página.
                    <Button asChild variant="link" className="mt-2">
                        <Link href="/dashboard">Voltar ao Painel</Link>
                    </Button>
                </AlertDescription>
            </Alert>
        </div>
    )
  }

  return <AppLayout>{children}</AppLayout>;
}
