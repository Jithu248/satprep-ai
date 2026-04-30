"use client";

import { useState } from "react";
import { Settings, User, Bell, Shield, Palette, Key, Save } from "lucide-react";
import clsx from "clsx";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    name: "Student",
    email: "student@example.com",
    targetScore: 1400,
    testDate: "2025-06-15",
    dailyGoal: 60,
    notifications: true,
    emailReminders: true,
    studyReminders: true,
    darkMode: true,
    openaiKey: "",
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "api", label: "API Keys", icon: Key },
    { id: "privacy", label: "Privacy", icon: Shield },
  ];

  return (
    <div className="space-y-6 pt-12 lg:pt-0">
      <div>
        <div className="mb-2 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light">
            <Settings className="h-5 w-5 text-accent" />
          </div>
          <h1 className="text-3xl font-bold">Settings</h1>
        </div>
        <p className="text-muted">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar */}
        <div className="w-full lg:w-56">
          <div className="flex gap-1 overflow-x-auto lg:flex-col">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  "flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                  activeTab === tab.id ? "bg-accent text-white" : "text-muted hover:bg-card-hover hover:text-foreground"
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 rounded-2xl border border-border bg-card p-6">
          {activeTab === "profile" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Profile Settings</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-muted">Full Name</label>
                  <input
                    type="text"
                    value={settings.name}
                    onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-muted">Email</label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-muted">Target SAT Score</label>
                  <input
                    type="number"
                    value={settings.targetScore}
                    onChange={(e) => setSettings({ ...settings, targetScore: Number(e.target.value) })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-muted">SAT Test Date</label>
                  <input
                    type="date"
                    value={settings.testDate}
                    onChange={(e) => setSettings({ ...settings, testDate: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-muted">Daily Study Goal (minutes)</label>
                  <input
                    type="number"
                    value={settings.dailyGoal}
                    onChange={(e) => setSettings({ ...settings, dailyGoal: Number(e.target.value) })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Notification Preferences</h2>
              <div className="space-y-4">
                {[
                  { key: "notifications", label: "Push Notifications", desc: "Receive browser push notifications for reminders" },
                  { key: "emailReminders", label: "Email Reminders", desc: "Get daily study reminders via email" },
                  { key: "studyReminders", label: "Study Streak Reminders", desc: "Get notified to maintain your study streak" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between rounded-xl bg-background px-4 py-4">
                    <div>
                      <p className="font-medium text-sm">{item.label}</p>
                      <p className="text-xs text-muted">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => setSettings({ ...settings, [item.key]: !settings[item.key as keyof typeof settings] })}
                      className={clsx(
                        "relative h-6 w-11 rounded-full transition-colors",
                        settings[item.key as keyof typeof settings] ? "bg-accent" : "bg-border"
                      )}
                    >
                      <span className={clsx(
                        "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
                        settings[item.key as keyof typeof settings] ? "left-[22px]" : "left-0.5"
                      )} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Appearance</h2>
              <div className="flex items-center justify-between rounded-xl bg-background px-4 py-4">
                <div>
                  <p className="font-medium text-sm">Dark Mode</p>
                  <p className="text-xs text-muted">Use dark theme throughout the app</p>
                </div>
                <button
                  onClick={() => setSettings({ ...settings, darkMode: !settings.darkMode })}
                  className={clsx(
                    "relative h-6 w-11 rounded-full transition-colors",
                    settings.darkMode ? "bg-accent" : "bg-border"
                  )}
                >
                  <span className={clsx(
                    "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
                    settings.darkMode ? "left-[22px]" : "left-0.5"
                  )} />
                </button>
              </div>
            </div>
          )}

          {activeTab === "api" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">API Configuration</h2>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-muted">OpenAI API Key</label>
                <input
                  type="password"
                  value={settings.openaiKey}
                  onChange={(e) => setSettings({ ...settings, openaiKey: e.target.value })}
                  placeholder="sk-..."
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
                <p className="mt-2 text-xs text-muted">
                  Add your OpenAI API key to enable full AI-powered question solving and tutoring.
                </p>
              </div>
            </div>
          )}

          {activeTab === "privacy" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Privacy & Security</h2>
              <div className="space-y-4">
                <div className="rounded-xl bg-background px-4 py-4">
                  <p className="font-medium text-sm">Data Storage</p>
                  <p className="mt-1 text-xs text-muted">Your progress data is stored securely in Firebase. Only you can access your study data.</p>
                </div>
                <div className="rounded-xl bg-background px-4 py-4">
                  <p className="font-medium text-sm">Account Deletion</p>
                  <p className="mt-1 text-xs text-muted">You can request to delete your account and all associated data at any time.</p>
                  <button className="mt-3 rounded-lg bg-danger/10 px-4 py-2 text-sm font-medium text-danger transition-colors hover:bg-danger/20">
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <Save className="h-4 w-4" />
              {saved ? "Saved!" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
