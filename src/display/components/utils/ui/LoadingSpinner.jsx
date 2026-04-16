import React from 'react';
import { cn } from '@/utils';

/**
 * LoadingSpinner component with customizable size, color and variant
 */
const LoadingSpinner = ({
    size = 'md',
    color = 'primary',
    variant = 'default',
    className = '',
    label = 'Loading...'
}) => {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8',
        xl: 'w-12 h-12'
    };

    const colorClasses = {
        primary: 'text-blue-600',
        secondary: 'text-gray-600',
        success: 'text-green-600',
        warning: 'text-yellow-600',
        danger: 'text-red-600',
        white: 'text-white',
        current: 'text-current'
    };

    const _variantClasses = {
        default: '',
        dots: '',
        ring: '',
        bars: ''
    };

    const renderSpinner = () => {
        switch (variant) {
            case 'dots':
                return (
                    <div className="flex space-x-1">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className={cn(
                                    'w-2 h-2 rounded-full animate-bounce',
                                    colorClasses[color],
                                    i === 1 && 'animation-delay-200',
                                    i === 2 && 'animation-delay-400'
                                )}
                            />
                        ))}
                    </div>
                );

            case 'ring':
                return (
                    <div className={cn('relative', sizeClasses[size])}>
                        <div className={cn(
                            'absolute inset-0 rounded-full border-2 border-current opacity-20',
                            colorClasses[color]
                        )} />
                        <div className={cn(
                            'absolute inset-0 rounded-full border-2 border-current border-t-transparent animate-spin',
                            colorClasses[color]
                        )} />
                    </div>
                );

            case 'bars':
                return (
                    <div className="flex space-x-1">
                        {[0, 1, 2, 3, 4].map((i) => (
                            <div
                                key={i}
                                className={cn(
                                    'w-1 h-4 bg-current animate-pulse',
                                    colorClasses[color],
                                    i === 0 && 'animation-delay-0',
                                    i === 1 && 'animation-delay-100',
                                    i === 2 && 'animation-delay-200',
                                    i === 3 && 'animation-delay-300',
                                    i === 4 && 'animation-delay-400'
                                )}
                                style={{ animationDuration: '1s' }}
                            />
                        ))}
                    </div>
                );

            default:
                return (
                    <div className={cn('relative', sizeClasses[size])}>
                        <div className={cn(
                            'absolute inset-0 rounded-full border-2 border-current opacity-20',
                            colorClasses[color]
                        )} />
                        <div className={cn(
                            'absolute inset-0 rounded-full border-2 border-current border-t-transparent animate-spin',
                            colorClasses[color]
                        )} />
                    </div>
                );
        }
    };

    return (
        <div
            className={cn(
                'inline-flex items-center justify-center',
                className
            )}
            role="status"
            aria-label={label}
        >
            {renderSpinner()}
            {label && (
                <span className="sr-only">
                    {label}
                </span>
            )}
        </div>
    );
};

export default LoadingSpinner;