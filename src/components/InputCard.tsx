import React from 'react';
import type { WindowInput } from '../logic/windowCalculations';

interface InputCardProps {
    values: WindowInput;
    onChange: (field: keyof WindowInput, value: string | number | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="numberOfWindows">Number of Windows</label>
                    <input
                        type="number"
                        id="numberOfWindows"
                        min="1"
                        max="50"
                        value={values.numberOfWindows}
                        onChange={(e) => onChange('numberOfWindows', Math.max(1, parseInt(e.target.value) || 1))}
                    />
                </div>

                <div>
                    <label htmlFor="windowType">Window Type</label>
                    <select
                        id="windowType"
                        value={values.windowType}
                        onChange={(e) => onChange('windowType', e.target.value)}
                    >
                        <option value="single-hung">Single-Hung</option>
                        <option value="double-hung">Double-Hung</option>
                        <option value="sliding">Sliding</option>
                        <option value="casement">Casement</option>
                        <option value="bay-bow">Bay / Bow</option>
                        <option value="picture">Picture</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="windowMaterial">Window Material</label>
                    <select
                        id="windowMaterial"
                        value={values.windowMaterial}
                        onChange={(e) => onChange('windowMaterial', e.target.value)}
                    >
                        <option value="vinyl">Vinyl</option>
                        <option value="aluminum">Aluminum</option>
                        <option value="wood">Wood</option>
                        <option value="fiberglass">Fiberglass</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="glassType">Glass Type</label>
                    <select
                        id="glassType"
                        value={values.glassType}
                        onChange={(e) => onChange('glassType', e.target.value)}
                    >
                        <option value="single-pane">Single-Pane</option>
                        <option value="double-pane">Double-Pane</option>
                        <option value="triple-pane">Triple-Pane</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="energyEfficiency">Energy Efficiency</label>
                    <select
                        id="energyEfficiency"
                        value={values.energyEfficiency}
                        onChange={(e) => onChange('energyEfficiency', e.target.value)}
                    >
                        <option value="standard">Standard</option>
                        <option value="low-e">Low-E Coating</option>
                        <option value="energy-star">Energy Star</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="installationType">Installation Type</label>
                    <select
                        id="installationType"
                        value={values.installationType}
                        onChange={(e) => onChange('installationType', e.target.value)}
                    >
                        <option value="retrofit">Retrofit (Insert)</option>
                        <option value="full-frame">Full-Frame Replacement</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="homeType">Home Type</label>
                    <select
                        id="homeType"
                        value={values.homeType}
                        onChange={(e) => onChange('homeType', e.target.value)}
                    >
                        <option value="single-story">Single-Story</option>
                        <option value="two-story">Two-Story</option>
                        <option value="three-story">Three-Story+</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="locationIndex">Location Cost Index</label>
                    <select
                        id="locationIndex"
                        value={values.locationIndex}
                        onChange={(e) => onChange('locationIndex', e.target.value)}
                    >
                        <option value="low">Low Cost Area</option>
                        <option value="average">Average Cost Area</option>
                        <option value="high">High Cost Area</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <div className="checkbox-group">
                    <input
                        type="checkbox"
                        id="removalDisposal"
                        checked={values.removalDisposal}
                        onChange={(e) => onChange('removalDisposal', e.target.checked)}
                    />
                    <label htmlFor="removalDisposal">Include Removal & Disposal of Old Windows</label>
                </div>
            </div>
        </div>
    );
};
