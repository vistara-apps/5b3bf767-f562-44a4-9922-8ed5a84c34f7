'use client';

import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { cva } from 'class-variance-authority';

const statusVariants = cva(
  'flex items-center space-x-3 p-3 rounded-md border animate-fade-in',
  {
    variants: {
      variant: {
        pending: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-300',
        success: 'bg-accent/10 border-accent/20 text-accent',
        error: 'bg-red-500/10 border-red-500/20 text-red-300',
      },
    },
  }
);

interface TransactionStatusProps {
  variant: 'pending' | 'success' | 'error';
  txHash?: string;
}

export function TransactionStatus({ variant, txHash }: TransactionStatusProps) {
  const getIcon = () => {
    switch (variant) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'success':
        return <CheckCircle className="w-4 h-4" />;
      case 'error':
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getMessage = () => {
    switch (variant) {
      case 'pending':
        return 'Transaction pending...';
      case 'success':
        return 'Tip sent successfully! 🎉';
      case 'error':
        return 'Transaction failed. Please try again.';
    }
  };

  return (
    <div className={statusVariants({ variant })}>
      {getIcon()}
      <div className="flex-1">
        <p className="text-sm font-medium">{getMessage()}</p>
        {txHash && (
          <a
            href={`https://basescan.org/tx/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs opacity-75 hover:opacity-100 underline"
          >
            View on BaseScan
          </a>
        )}
      </div>
    </div>
  );
}
