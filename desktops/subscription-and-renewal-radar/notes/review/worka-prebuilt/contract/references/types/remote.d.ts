export declare function useLedger(): {
    data: {
        rows: {
            name: string;
            category: "AI 工具" | "云基建" | "影音" | "效率";
            currency: "CNY" | "EUR" | "HKD" | "JPY" | "USD";
            amount: number;
            period: "季付" | "年付" | "月付";
            next: string;
            auto: boolean;
            review?: {
                lastUsed: string | null;
                deadline: string;
                alternative: string;
            } | undefined;
            cancelled?: {
                day: string;
                rate: number;
                annual: number;
            } | undefined;
            id: string;
        }[];
        rates: {
            USD: number;
            EUR: number;
            HKD: number;
            JPY: number;
        };
        today: string;
    } | undefined;
    error: Error | undefined;
    linked: string | undefined;
    refresh: () => Promise<{
        rows: {
            name: string;
            category: "AI 工具" | "云基建" | "影音" | "效率";
            currency: "CNY" | "EUR" | "HKD" | "JPY" | "USD";
            amount: number;
            period: "季付" | "年付" | "月付";
            next: string;
            auto: boolean;
            review?: {
                lastUsed: string | null;
                deadline: string;
                alternative: string;
            } | undefined;
            cancelled?: {
                day: string;
                rate: number;
                annual: number;
            } | undefined;
            id: string;
        }[];
        rates: {
            USD: number;
            EUR: number;
            HKD: number;
            JPY: number;
        };
        today: string;
    } | undefined>;
    change: (input: {
        kind: "assess";
        value: {
            id: string;
            review: {
                lastUsed: string | null;
                deadline: string;
                alternative: string;
            };
        };
    } | {
        kind: "mark";
        value: {
            id: string;
            done: boolean;
        };
    }, options?: import("@dsh-workbench/runtime").ActionOptions) => Promise<{
        id: string;
        status: "queued";
    }>;
    host: {
        openLinkedNote: (key: string, direction: "source" | "target") => Promise<void>;
        openSetup: () => Promise<void>;
        requestFromNote: (query: string, input: import("@dsh-workbench/runtime").JsonValue, requestId: string) => Promise<{
            sessionId: string;
        }>;
        setCompactSurface: (surface: "card" | "transparent") => Promise<void>;
        openSession: (sessionId: string) => Promise<void>;
        openNote: (noteId: string, itemId?: string) => Promise<void>;
        copyText: (text: string) => Promise<void>;
        openExternal: (url: string) => Promise<void>;
        holdBackground: (spec: Parameters<import("@dsh-workbench/runtime/internal").Runtime["background"]["hold"]>[0]) => Promise<{
            accepted: boolean;
            key: string;
        }>;
        releaseBackground: (key: string) => Promise<{
            released: boolean;
            key: string;
        }>;
        listBackground: () => Promise<import("@dsh-workbench/runtime/internal").BackgroundEntry[]>;
        resources: import("@dsh-workbench/runtime/internal").ResourcesClient;
        resolvePreviewUrl: (url: string) => Promise<string>;
    };
};
