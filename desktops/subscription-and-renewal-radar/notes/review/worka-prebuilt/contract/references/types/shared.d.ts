import { type ReactNode } from 'react';
import { type Snapshot } from './domain';
export declare const ledgerName = "\u8BA2\u9605\u670D\u52A1\u603B\u89C8\u4E0E\u6708\u5EA6\u6298\u7B97";
export declare const reviewName = "\u5F85\u8BC4\u4F30\u53D6\u6D88\u4E0E\u66FF\u4EE3\u6E05\u5355";
export declare const titleStyle = "text-lg font-semibold tracking-tight";
export declare const muted = "text-sm text-muted-foreground";
export declare const rows = "divide-y divide-border border-y border-border";
export declare const selectStyle = "h-10 w-full rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
export declare function useToday(): string;
export declare function Surface({ name, children }: {
    name: string;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Hero({ label, amount, aside, kind }: {
    label: string;
    amount: number;
    aside: ReactNode;
    kind: 'ledger' | 'review';
}): import("react").JSX.Element;
export declare function CompactSummary({ data, kind }: {
    data: Snapshot;
    kind: 'ledger' | 'review';
}): import("react").JSX.Element;
export declare function ErrorLine({ error }: {
    error?: Error | null;
}): import("react").JSX.Element | null;
