import { Moon, Sun, Bell, Shield } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Settings() {
  const { theme, setTheme, toggleTheme } = useTheme();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Settings
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Customize your application preferences.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-text-muted mt-0.5">
                Choose light or dark mode. Preference is saved locally.
              </p>
            </div>
            <Button variant="outline" onClick={toggleTheme}>
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4" /> Light
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" /> Dark
                </>
              )}
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`h-24 rounded-[16px] border-2 transition-colors ${
                theme === 'light'
                  ? 'border-brand-500'
                  : 'border-border'
              } bg-white`}
              aria-label="Light theme"
            />
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`h-24 rounded-[16px] border-2 transition-colors ${
                theme === 'dark'
                  ? 'border-brand-500'
                  : 'border-border'
              } bg-black`}
              aria-label="Dark theme"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-[12px] bg-surface-muted flex items-center justify-center">
              <Bell className="h-5 w-5 text-text-secondary" />
            </div>
            <div>
              <p className="text-sm font-medium">In-app alerts</p>
              <p className="text-xs text-text-muted mt-0.5">
                Toast notifications for create, update, and delete actions are
                enabled by default.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-[12px] bg-surface-muted flex items-center justify-center">
              <Shield className="h-5 w-5 text-text-secondary" />
            </div>
            <div>
              <p className="text-sm font-medium">Protected sessions</p>
              <p className="text-xs text-text-muted mt-0.5">
                Your session uses JWT authentication with secure cookie support
                and password hashing.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}