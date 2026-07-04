"use client";

import { useState } from "react";
import { createApp } from "@/app/(auth)/dashboard/actions";

export function CreateAppForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const formData = new FormData(e.currentTarget);
    const result = await createApp(formData);

    setPending(false);

    if (result.error) {
      setError(result.error);
    } else {
      setIsOpen(false);
      window.location.reload();
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-[var(--signal)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--signal-bright)] transition-colors"
      >
        Create app
      </button>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--faint)] focus:outline-none focus:border-[var(--signal)]";

  return (
    <div className="max-w-md rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6">
      <h2 className="text-lg font-bold tracking-tight">Create app</h2>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label
            htmlFor="slug"
            className="block text-sm font-medium text-[var(--ink2)] mb-1.5"
          >
            Slug
          </label>
          <input
            type="text"
            id="slug"
            name="slug"
            pattern="[a-z0-9-]+"
            required
            className={inputClass}
            placeholder="my-app"
          />
          <p className="mt-1.5 text-xs text-[var(--muted)]">
            Lowercase letters, numbers, and hyphens. This becomes your appcast
            URL.
          </p>
        </div>
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-[var(--ink2)] mb-1.5"
          >
            Display name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className={inputClass}
            placeholder="My App"
          />
        </div>
        {error && (
          <div className="rounded-lg border border-[var(--signal)]/40 bg-[var(--signal)]/10 px-3 py-2 text-sm text-[var(--signal-bright)]">
            {error}
          </div>
        )}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-[var(--signal)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--signal-bright)] transition-colors disabled:opacity-50"
          >
            {pending ? "Creating…" : "Create"}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setError(null);
            }}
            className="rounded-lg border border-[var(--line2)] px-4 py-2.5 text-sm text-[var(--ink2)] hover:text-[var(--ink)] transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
