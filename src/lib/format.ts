export const sarM = (v: number, d = 2) => `SAR ${(v / 1e6).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d })}m`;
export const sarK = (v: number) => `SAR ${Math.round(v / 1000).toLocaleString("en-US")}k`;
export const sar = (v: number) => `SAR ${Math.round(v).toLocaleString("en-US")}`;
export const num = (v: number, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export const pct = (v: number, d = 0) => `${(v * 100).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d })}%`;
/** Compact SAR for axes: 0, 500k, 1.5m */
export const axisSar = (v: number) => (Math.abs(v) >= 1e6 ? `${+(v / 1e6).toFixed(1)}m` : Math.abs(v) >= 1e3 ? `${Math.round(v / 1e3)}k` : `${v}`);
export const sarRangeM = (a: number, b: number, d = 2) => `SAR ${(a / 1e6).toFixed(d)}–${(b / 1e6).toFixed(d)}m`;
