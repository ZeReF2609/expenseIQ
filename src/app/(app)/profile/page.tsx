'use client';

import { SettingsForm } from "@/components/settings-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";

export default function ProfilePage() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{t('profile.title')}</h1>
      <Card>
        <CardHeader>
          <CardTitle>{t('profile.manageProfileCardTitle')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{t('profile.manageProfileCardDescription')}</p>
        </CardContent>
      </Card>
      <SettingsForm />
    </div>
  );
}
