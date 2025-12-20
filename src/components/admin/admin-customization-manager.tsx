
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Brush, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getAppSettings, updateAppSettings } from '@/lib/data-service';
import type { AppSettings } from '@/lib/types';
import Image from 'next/image';

type FormValues = {
  logo?: FileList;
  favicon?: FileList;
  show_logo_text: boolean;
};

export function AdminCustomizationManager() {
  const { register, handleSubmit, setValue, watch, formState: { isSubmitting } } = useForm<FormValues>();
  const { toast } = useToast();
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [loading, setLoading] = useState(true);

  const showLogoText = watch('show_logo_text');

  useEffect(() => {
    async function loadSettings() {
      setLoading(true);
      try {
        const currentSettings = await getAppSettings();
        if (currentSettings) {
          setSettings(currentSettings);
          setValue('show_logo_text', currentSettings.showLogoText);
        }
      } catch (error) {
        console.error("Failed to load app settings", error);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, [setValue]);

  const onSubmit = async (data: FormValues) => {
    if (!settings) {
        toast({
            title: "Erro",
            description: "Não foi possível carregar as configurações para atualizar.",
            variant: "destructive",
        });
        return;
    }

    try {
        const formData = new FormData();
        
        // Append files only if they are selected
        if (data.logo && data.logo.length > 0) {
            formData.append('logo', data.logo[0]);
        }
        if (data.favicon && data.favicon.length > 0) {
            formData.append('favicon', data.favicon[0]);
        }
        
        // Always append the boolean value
        formData.append('show_logo_text', String(data.show_logo_text));
        
        await updateAppSettings(settings.id, formData);

        toast({
            title: "Sucesso!",
            description: "As configurações de personalização foram atualizadas.",
        });
        // Reload the page to see the changes reflected everywhere
        window.location.reload();
    } catch (error) {
        console.error("Failed to update settings", error);
        toast({
            title: "Erro",
            description: "Não foi possível salvar as configurações.",
            variant: "destructive"
        });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brush />
          Personalização da Aplicação
        </CardTitle>
        <CardDescription>
          Faça o upload da sua logo, favicon e defina outras opções de aparência.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6 items-start">
                <div className="space-y-2">
                    <Label htmlFor="logo">Logo</Label>
                    <Input id="logo" type="file" accept="image/png, image/jpeg, image/svg+xml" {...register("logo")} />
                    <p className="text-xs text-muted-foreground">Recomendado: SVG ou PNG com fundo transparente.</p>
                    {settings?.logoUrl && (
                        <div className="mt-4 p-4 border rounded-md bg-muted/50">
                            <p className="text-sm font-medium mb-2">Logo Atual:</p>
                            <Image src={settings.logoUrl} alt="Logo atual" width={120} height={40} className="object-contain" />
                        </div>
                    )}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="favicon">Favicon</Label>
                    <Input id="favicon" type="file" accept="image/x-icon, image/png, image/svg+xml" {...register("favicon")} />
                    <p className="text-xs text-muted-foreground">Recomendado: .ico, .png ou .svg (32x32px).</p>
                    {settings?.faviconUrl && (
                         <div className="mt-4 p-4 border rounded-md bg-muted/50">
                            <p className="text-sm font-medium mb-2">Favicon Atual:</p>
                            <Image src={settings.faviconUrl} alt="Favicon atual" width={32} height={32} className="object-contain" />
                        </div>
                    )}
                </div>
            </div>

            <div className="flex items-center space-x-2">
                <Switch id="show-logo-text" {...register("show_logo_text")} checked={showLogoText} onCheckedChange={(checked) => setValue('show_logo_text', checked)} />
                <Label htmlFor="show-logo-text">Exibir o nome "RunRead" ao lado da logo</hLabel>
            </div>
            
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Salvar Alterações
            </Button>
        </form>
      </CardContent>
    </Card>
  );
}
