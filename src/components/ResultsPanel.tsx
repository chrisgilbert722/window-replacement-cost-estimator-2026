import React from 'react';
import type { WindowResult } from '../logic/windowCalculations';

interface ResultsPanelProps {
    result: WindowResult;
    numberOfWindows: number;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, numberOfWindows }) => {
    return (
        <div className="card" style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Cost for {numberOfWindows} Window{numberOfWindows !== 1 ? 's' : ''}
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-1)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.85, marginBottom: 'var(--space-2)' }}>
                    {formatCurrency(result.perWindowLow)} – {formatCurrency(result.perWindowHigh)} per window
                </p>
                <p style={{ fontSize: '0.8rem', opacity: 0.75 }}>
                    Timeline: {result.timelineDays} | Energy savings: {result.energySavingsRange}
                </p>
            </div>
        </div>
    );
};
