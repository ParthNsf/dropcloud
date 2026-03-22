'use client';

import React, { useState } from 'react';
import { Toaster } from 'sonner';
import UploadStepper from './UploadStepper';
import DropZoneStep from './DropZoneStep';
import ProgressStep from './ProgressStep';
import FileSettingsStep from './FileSettingsStep';

export default function UploadClient() {
  const [step, setStep] = useState(1);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  function handleFilesSelected(files: File[]) {
    setSelectedFiles(files);
    setStep(2);
  }

  function handleProgressComplete() {
    setStep(3);
  }

  function handleSettingsComplete() {
    setStep(1);
    setSelectedFiles([]);
  }

  return (
    <div className="px-4 py-8 max-w-2xl mx-auto xl:px-6">
      {/* Page title */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
          Upload Files
        </h1>
        <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
          Drop it. Store it. Share it — in three easy steps.
        </p>
      </div>

      {/* Stepper */}
      <UploadStepper currentStep={step} />

      {/* Step content */}
      <div className="glass-card p-6">
        {/* Step labels */}
        <div className="mb-6">
          <h2 className="text-lg font-bold" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
            {step === 1 && 'Choose Files to Upload'}
            {step === 2 && 'Uploading Your Files'}
            {step === 3 && 'Configure File Settings'}
          </h2>
          <p className="text-sm mt-1" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
            {step === 1 && 'Drag and drop or browse from your device. Multiple files supported.'}
            {step === 2 && 'Hang tight while your files are being securely uploaded to DropCloud.'}
            {step === 3 && 'Set the display name, visibility, and tags for your uploaded files.'}
          </p>
        </div>

        {step === 1 && <DropZoneStep onFilesSelected={handleFilesSelected} />}
        {step === 2 && <ProgressStep files={selectedFiles} onComplete={handleProgressComplete} />}
        {step === 3 && <FileSettingsStep files={selectedFiles} onComplete={handleSettingsComplete} />}
      </div>

      {/* Storage note */}
      <p className="text-center text-xs mt-6" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
        You have <span style={{ color: '#F59E0B' }}>87 GB</span> of storage remaining on your Pro plan.
        <a href="/subscription" className="ml-1 hover:opacity-80 transition-opacity" style={{ color: '#0066FF' }}>
          Upgrade for more →
        </a>
      </p>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1A2235',
            border: '1px solid #1E2D45',
            color: '#F1F5F9',
            fontFamily: 'DM Sans, sans-serif',
            borderRadius: '12px',
          },
        }}
      />
    </div>
  );
}