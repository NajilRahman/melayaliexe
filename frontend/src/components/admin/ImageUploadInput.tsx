'use client';

import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import { clientApi } from '@/lib/api';
import { LogoSpinner } from '@/components/ui/LogoSpinner';

export function ImageUploadInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);

    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      });

      const res = await clientApi<{ url: string }>('/admin/cms/upload', {
        method: 'POST',
        body: JSON.stringify({ filename: file.name, dataUrl }),
      });
      onChange(res.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-1.5">
      <label className="block font-semibold text-brand-slate">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/concept-cafe.jpg or https://..."
          className="flex-1 rounded-xl border border-brand-border px-3 py-2 font-mono text-[11px]"
        />
        <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-brand-canvas px-3 py-2 text-[11px] font-semibold hover:border-brand-olive shrink-0">
          {uploading ? <LogoSpinner size="xs" tone="light" /> : <Upload className="h-3.5 w-3.5" />}
          {uploading ? 'Uploading...' : 'Upload'}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFile}
            className="hidden"
          />
        </label>
      </div>
      {error && <p className="text-[11px] text-red-600">{error}</p>}
      {value && (
        <img
          src={value}
          alt={label}
          className="h-16 w-28 rounded-lg object-cover border border-brand-border"
        />
      )}
    </div>
  );
}
