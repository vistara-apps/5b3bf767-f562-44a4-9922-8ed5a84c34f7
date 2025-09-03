'use client';

import { Heart, Loader2, Check } from 'lucide-react';
import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

const tipButtonVariants = cva(
  'btn flex items-center justify-center space-x-2 transition-all duration-200',
  {
    variants: {
      variant: {
        default: 'btn-primary hover:scale-105',
        processing: 'bg-surface text-text-secondary cursor-not-allowed',
        success: 'bg-accent text-black',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

interface TipButtonProps {
  variant: 'default' | 'processing' | 'success';
  onClick: () => void;
  disabled?: boolean;
}

export function TipButton({ variant, onClick, disabled }: TipButtonProps) {
  const getIcon = () => {
    switch (variant) {
      case 'processing':
        return <Loader2 className="w-4 h-4 animate-spin" />;
      case 'success':
        return <Check className="w-4 h-4" />;
      default:
        return <Heart className="w-4 h-4" />;
    }
  };

  const getText = () => {
    switch (variant) {
      case 'processing':
        return 'Processing...';
      case 'success':
        return 'Tipped!';
      default:
        return 'Like & Tip';
    }
  };

  return (
    <button
      className={clsx(tipButtonVariants({ variant }))}
      onClick={onClick}
      disabled={disabled}
    >
      {getIcon()}
      <span>{getText()}</span>
    </button>
  );
}
