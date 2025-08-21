import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { CheckCircle, Clock, XCircle, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';

const statusVariants = cva(
  'inline-flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium',
  {
    variants: {
      variant: {
        success: 'bg-green-100 text-green-800',
        pending: 'bg-yellow-100 text-yellow-800',
        failed: 'bg-red-100 text-red-800',
      },
    },
  }
);

interface DeploymentStatusProps extends VariantProps<typeof statusVariants> {
  variant: 'success' | 'pending' | 'failed';
  message?: string;
}

export const DeploymentStatus: React.FC<DeploymentStatusProps> = ({ variant, message }) => {
  const icons = {
    success: CheckCircle,
    pending: variant === 'pending' ? Loader2 : Clock,
    failed: XCircle,
  };
  
  const Icon = icons[variant];
  
  const defaultMessages = {
    success: 'Deployed successfully',
    pending: 'Deploying to Vercel...',
    failed: 'Deployment failed',
  };

  return (
    <div className={clsx(statusVariants({ variant }))}>
      <Icon className={`h-4 w-4 ${variant === 'pending' ? 'animate-spin' : ''}`} />
      <span>{message || defaultMessages[variant]}</span>
    </div>
  );
};