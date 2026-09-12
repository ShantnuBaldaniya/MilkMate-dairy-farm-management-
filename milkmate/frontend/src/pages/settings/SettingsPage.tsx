import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const SettingsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glass sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-400">Workspace settings</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Farm configuration</h1>
        </div>
        <Button variant="success">Save preferences</Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <h2 className="text-lg font-semibold text-white">Theme</h2>
          <p className="mt-2 text-sm text-slate-400">Toggle dark and light modes for the whole dashboard.</p>
          <div className="mt-4 space-y-3">
            <Badge variant="default">Dark Mode</Badge>
            <Badge variant="success">Glass UI</Badge>
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-white">Notifications</h2>
          <p className="mt-2 text-sm text-slate-400">Manage notification preferences for farm alerts.</p>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <span>Vaccination alerts</span>
              <Badge variant="success">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <span>Sale reminders</span>
              <Badge variant="default">Disabled</Badge>
            </div>
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-white">Security</h2>
          <p className="mt-2 text-sm text-slate-400">Update your password and authentication settings.</p>
          <Button className="mt-4" variant="ghost">Manage security</Button>
        </Card>
      </div>
    </div>
  );
};
