'use client';

import { useState } from 'react';
import { MemeState } from '@/lib/templates';

interface ControlsPanelProps {
  memeState: MemeState;
  onStateChange: (state: MemeState) => void;
  onSave: () => void;
  onExport: () => void;
  onReset: () => void;
  isSaving: boolean;
  isExporting?: boolean;
}

export default function ControlsPanel({
  memeState,
  onStateChange,
  onSave,
  onExport,
  onReset,
  isSaving,
  isExporting = false,
}: ControlsPanelProps) {
  const [templateFileName, setTemplateFileName] = useState<string | null>(null);

  const updateSpeech = (updates: Partial<MemeState['speechBubble']>) => {
    onStateChange({
      ...memeState,
      speechBubble: { ...memeState.speechBubble, ...updates },
    });
  };

  const updateLabel = (updates: Partial<MemeState['factoryLabel']>) => {
    onStateChange({
      ...memeState,
      factoryLabel: { ...memeState.factoryLabel, ...updates },
    });
  };

  const handleTemplateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setTemplateFileName(file.name);
      onStateChange({ ...memeState, templateImage: URL.createObjectURL(file) });
    }
  };

  return (
    <div className="space-y-5">
      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onExport}
          disabled={isExporting}
          className="btn-primary flex-1"
        >
          {isExporting ? 'Exporting...' : 'Download'}
        </button>
        <button
          onClick={onSave}
          disabled={isSaving}
          className="btn-success flex-1"
        >
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </div>

      {/* Speech Text */}
      <section className="card p-4 space-y-4">
        <h3 className="text-sm font-semibold text-white">Speech Text</h3>
        
        <div>
          <label className="label">Text</label>
          <textarea
            value={memeState.speechBubble.text}
            onChange={(e) => updateSpeech({ text: e.target.value })}
            className="input resize-none h-24"
            placeholder="What is Factory Cat saying?"
          />
        </div>

        <div>
          <label className="label">Font Size: {memeState.speechBubble.fontSize}px</label>
          <input
            type="range"
            min="16"
            max="64"
            value={memeState.speechBubble.fontSize}
            onChange={(e) => updateSpeech({ fontSize: Number(e.target.value) })}
          />
        </div>
      </section>

      {/* Factory Label */}
      <section className="card p-4 space-y-4">
        <h3 className="text-sm font-semibold text-white">Factory Label</h3>
        
        <div>
          <label className="label">Text</label>
          <input
            type="text"
            value={memeState.factoryLabel.text}
            onChange={(e) => updateLabel({ text: e.target.value })}
            className="input"
            placeholder="Factory name..."
          />
        </div>

        <div>
          <label className="label">Font Size: {memeState.factoryLabel.fontSize}px</label>
          <input
            type="range"
            min="24"
            max="96"
            value={memeState.factoryLabel.fontSize}
            onChange={(e) => updateLabel({ fontSize: Number(e.target.value) })}
          />
        </div>
      </section>

      {/* Template Image */}
      <section className="card p-4 space-y-4">
        <h3 className="text-sm font-semibold text-white">Template</h3>
        
        <div className="flex items-center gap-3">
          <label className="btn-secondary cursor-pointer text-xs flex-shrink-0">
            Upload Image
            <input
              type="file"
              accept="image/*"
              onChange={handleTemplateUpload}
              className="hidden"
            />
          </label>
          <span className="text-xs text-white/40 truncate">
            {templateFileName || 'Using default'}
          </span>
        </div>
      </section>

      {/* Reset */}
      <button
        onClick={onReset}
        className="w-full text-xs text-white/40 hover:text-white transition-colors py-2"
      >
        Reset to defaults
      </button>
    </div>
  );
}
