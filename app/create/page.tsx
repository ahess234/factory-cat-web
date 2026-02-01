'use client';

import { useState, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Konva from 'konva';
import { MemeState, getDefaultMemeState } from '@/lib/templates';
import { downloadPNG, saveMemeToGallery } from '@/lib/export';
import TopBar from '@/components/TopBar';
import ControlsPanel from '@/components/ControlsPanel';
import { ToastContainer, useToast } from '@/components/Toast';

const MemeEditor = dynamic(() => import('@/components/MemeEditor'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-white/40 text-sm">Loading editor...</div>
    </div>
  ),
});

export default function CreatePage() {
  const [memeState, setMemeState] = useState<MemeState>(getDefaultMemeState());
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const stageRef = useRef<Konva.Stage>(null);
  const { toasts, addToast, removeToast } = useToast();

  const handleExport = useCallback(() => {
    if (!stageRef.current) return;
    
    setIsExporting(true);
    try {
      downloadPNG(stageRef.current);
      addToast('PNG downloaded!', 'success');
    } catch (error) {
      addToast('Export failed', 'error');
    } finally {
      setIsExporting(false);
    }
  }, [addToast]);

  const handleSave = useCallback(async () => {
    if (!stageRef.current) {
      addToast('Editor not ready, please try again', 'error');
      return;
    }

    setIsSaving(true);
    try {
      await saveMemeToGallery({
        stage: stageRef.current,
        templateId: memeState.templateId,
      });
      addToast('Saved to gallery!', 'success');
    } catch (error) {
      console.error('Save failed:', error);
      addToast('Save failed', 'error');
    } finally {
      setIsSaving(false);
    }
  }, [memeState.templateId, addToast]);

  const handleReset = useCallback(() => {
    setMemeState(getDefaultMemeState());
    addToast('Reset to defaults', 'info');
  }, [addToast]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
      <TopBar />
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <main className="flex-1 flex">
        {/* Controls Panel - Fixed Width */}
        <aside className="w-[360px] flex-shrink-0 border-r border-white/5 bg-neutral-900/50 p-5 overflow-y-auto">
          <ControlsPanel
            memeState={memeState}
            onStateChange={setMemeState}
            onSave={handleSave}
            onExport={handleExport}
            onReset={handleReset}
            isSaving={isSaving}
            isExporting={isExporting}
          />
        </aside>

        {/* Canvas Area */}
        <div className="flex-1 p-6 overflow-auto bg-[#0a0a0a]">
          <div className="h-full flex items-start justify-center">
            <MemeEditor
              memeState={memeState}
              onStateChange={setMemeState}
              stageRef={stageRef}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
