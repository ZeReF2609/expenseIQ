import { SettingsForm } from "@/components/settings-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Profile & Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Your Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <p>In this section, you will be able to manage your profile information, such as your name, default currency, and monthly budget settings.</p>
        </CardContent>
      </Card>
      <SettingsForm />
    </div>
  );
}
