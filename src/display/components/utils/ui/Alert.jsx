import React from 'react';
import { cn } from '@/utils';
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';

/**
 * Alert component for displaying messages with different severity levels
 */
const Alert = ({
    children,
    variant = 'info',
    title,
    dismissible = false,
    onDismiss,
    className = '',
    icon: Icon,
    ...props
}) => {
    const variantConfig = {
        info: {
            bg: 'bg-blue-50',
            border: 'border-blue-200',
            text: 'text-blue-800',
            icon: Info,
            iconColor: 'text-blue-600'
        },
        success: {
            bg: 'bg-green-50',
            border: 'border-green-200',
            text: 'text-green-800',
            icon: CheckCircle,
            iconColor: 'text-green-600'
        },
        warning: {
            bg: 'bg-yellow-50',
            border: 'border-yellow-200',
            text: 'text-yellow-800',
            icon: AlertCircle,
            iconColor: 'text-yellow-600'
        },
        error: {
            bg: 'bg-red-50',
            border: 'border-red-200',
            text: 'text-red-800',
            icon: XCircle,
            iconColor: 'text-red-600'
        }
    };

    const config = variantConfig[variant] || variantConfig.info;
    const IconComponent = Icon || config.icon;

    return (
        <div
            role="alert"
            className={cn(
                'rounded-lg border p-4',
                config.bg,
                config.border,
                config.text,
                className
            )}
            {...props}
        >
            <div className="flex items-start">
                <div className="flex-shrink-0">
                    <IconComponent className={cn('h-5 w-5', config.iconColor)} aria-hidden="true" />
                </div>
                <div className="ml-3 flex-1">
                    {title && (
                        <h3 className="text-sm font-medium mb-1">
                            {title}
                        </h3>
                    )}
                    <div className="text-sm">
                        {children}
                    </div>
                </div>
                {dismissible && (
                    <button
                        type="button"
                        className="ml-auto -mx-1.5 -my-1.5 rounded-lg p-1.5 inline-flex h-8 w-8 items-center justify-center hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-current/20"
                        onClick={onDismiss}
                        aria-label="Close"
                    >
                        <span className="sr-only">Close</span>
                        <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default Alert;