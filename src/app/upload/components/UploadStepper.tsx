'use client';

import React from 'react';
import { Check, CloudUpload, BarChart2, Settings } from 'lucide-react';
import Icon from '../../../components/ui/AppIcon';


const STEPS = [
  { id: 1, key: 'step-select', label: 'Select Files', icon: CloudUpload },
  { id: 2, key: 'step-upload', label: 'Uploading', icon: BarChart2 },
  { id: 3, key: 'step-settings', label: 'File Settings', icon: Settings },
];

interface UploadStepperProps {
  currentStep: number;
}

export default function UploadStepper({ currentStep }: UploadStepperProps) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {STEPS.map((step, i) => {
        const isDone = currentStep > step.id;
        const isActive = currentStep === step.id;
        const Icon = step.icon;

        return (
          <React.Fragment key={step.key}>
            <div className="flex flex-col items-center gap-2">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                style={{
                  background: isDone
                    ? 'linear-gradient(135deg, #10B981, #059669)'
                    : isActive
                    ? 'linear-gradient(135deg, #0066FF, #0052CC)'
                    : 'rgba(30,45,69,0.8)',
                  border: isActive ? '2px solid rgba(0,102,255,0.4)' : '2px solid transparent',
                  boxShadow: isActive ? '0 0 16px rgba(0,102,255,0.3)' : 'none',
                }}
              >
                {isDone ? (
                  <Check size={16} style={{ color: 'white' }} />
                ) : (
                  <Icon size={16} style={{ color: isActive ? 'white' : '#4B5563' }} />
                )}
              </div>
              <span
                className="text-xs font-medium whitespace-nowrap"
                style={{
                  color: isDone ? '#10B981' : isActive ? '#F1F5F9' : '#4B5563',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className="w-16 sm:w-24 h-px mx-2 mb-5 flex-shrink-0 transition-all duration-500"
                style={{
                  background: currentStep > step.id
                    ? 'linear-gradient(90deg, #10B981, #059669)'
                    : 'rgba(30,45,69,0.8)',
                }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}