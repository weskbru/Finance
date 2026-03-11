/**
 * Type shim for lucide-react loaded via importmap (esm.sh) at runtime.
 * Provides TypeScript types without requiring a local npm install.
 */
declare module 'lucide-react' {
  import * as React from 'react';

  export interface LucideProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string;
    strokeWidth?: number | string;
    color?: string;
  }

  export type LucideIcon = React.FC<LucideProps>;

  // Navigation
  export const ChevronLeft: LucideIcon;
  export const ChevronRight: LucideIcon;
  export const ChevronDown: LucideIcon;
  export const ChevronUp: LucideIcon;

  // Actions
  export const Plus: LucideIcon;
  export const X: LucideIcon;
  export const Check: LucideIcon;
  export const Pencil: LucideIcon;
  export const Trash2: LucideIcon;
  export const Download: LucideIcon;
  export const Upload: LucideIcon;
  export const Search: LucideIcon;

  // Finance
  export const Wallet: LucideIcon;
  export const CreditCard: LucideIcon;
  export const Banknote: LucideIcon;
  export const DollarSign: LucideIcon;
  export const TrendingUp: LucideIcon;
  export const TrendingDown: LucideIcon;
  export const BarChart2: LucideIcon;
  export const PieChart: LucideIcon;

  // UI / Misc
  export const Calendar: LucideIcon;
  export const Clock: LucideIcon;
  export const Settings: LucideIcon;
  export const AlertTriangle: LucideIcon;
  export const AlertCircle: LucideIcon;
  export const Info: LucideIcon;
  export const RefreshCw: LucideIcon;
  export const RotateCcw: LucideIcon;
  export const Filter: LucideIcon;
  export const SlidersHorizontal: LucideIcon;
  export const Bell: LucideIcon;
  export const Eye: LucideIcon;
  export const EyeOff: LucideIcon;
  export const ArrowLeft: LucideIcon;
  export const ArrowRight: LucideIcon;
  export const ArrowUp: LucideIcon;
  export const ArrowDown: LucideIcon;
}
