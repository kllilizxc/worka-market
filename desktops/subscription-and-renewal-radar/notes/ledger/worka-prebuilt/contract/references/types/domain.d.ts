import { z } from '@realiz3r/worka-runtime';
export declare const categories: readonly ['AI 工具', '云基建', '影音', '效率'];
export declare const currencies: readonly ['CNY', 'USD', 'EUR', 'HKD', 'JPY'];
export declare const periods: readonly ['月付', '季付', '年付'];
export declare const months: {
    月付: number;
    季付: number;
    年付: number;
};
export declare const day: z.ZodISODate;
export declare const id: z.ZodString;
export declare const billing: z.ZodObject<{
    name: z.ZodString;
    category: z.ZodEnum<{
        "AI \u5DE5\u5177": "AI 工具";
        云基建: "云基建";
        影音: "影音";
        效率: "效率";
    }>;
    currency: z.ZodEnum<{
        CNY: "CNY";
        EUR: "EUR";
        HKD: "HKD";
        JPY: "JPY";
        USD: "USD";
    }>;
    amount: z.ZodNumber;
    period: z.ZodEnum<{
        季付: "季付";
        年付: "年付";
        月付: "月付";
    }>;
    next: z.ZodISODate;
    auto: z.ZodBoolean;
}, z.core.$strip>;
export declare const review: z.ZodObject<{
    lastUsed: z.ZodNullable<z.ZodISODate>;
    deadline: z.ZodISODate;
    alternative: z.ZodString;
}, z.core.$strip>;
export declare const cancelled: z.ZodObject<{
    day: z.ZodISODate;
    rate: z.ZodNumber;
    annual: z.ZodNumber;
}, z.core.$strip>;
export declare const record: z.ZodObject<{
    name: z.ZodString;
    category: z.ZodEnum<{
        "AI \u5DE5\u5177": "AI 工具";
        云基建: "云基建";
        影音: "影音";
        效率: "效率";
    }>;
    currency: z.ZodEnum<{
        CNY: "CNY";
        EUR: "EUR";
        HKD: "HKD";
        JPY: "JPY";
        USD: "USD";
    }>;
    amount: z.ZodNumber;
    period: z.ZodEnum<{
        季付: "季付";
        年付: "年付";
        月付: "月付";
    }>;
    next: z.ZodISODate;
    auto: z.ZodBoolean;
    review: z.ZodOptional<z.ZodObject<{
        lastUsed: z.ZodNullable<z.ZodISODate>;
        deadline: z.ZodISODate;
        alternative: z.ZodString;
    }, z.core.$strip>>;
    cancelled: z.ZodOptional<z.ZodObject<{
        day: z.ZodISODate;
        rate: z.ZodNumber;
        annual: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const row: z.ZodObject<{
    name: z.ZodString;
    category: z.ZodEnum<{
        "AI \u5DE5\u5177": "AI 工具";
        云基建: "云基建";
        影音: "影音";
        效率: "效率";
    }>;
    currency: z.ZodEnum<{
        CNY: "CNY";
        EUR: "EUR";
        HKD: "HKD";
        JPY: "JPY";
        USD: "USD";
    }>;
    amount: z.ZodNumber;
    period: z.ZodEnum<{
        季付: "季付";
        年付: "年付";
        月付: "月付";
    }>;
    next: z.ZodISODate;
    auto: z.ZodBoolean;
    review: z.ZodOptional<z.ZodObject<{
        lastUsed: z.ZodNullable<z.ZodISODate>;
        deadline: z.ZodISODate;
        alternative: z.ZodString;
    }, z.core.$strip>>;
    cancelled: z.ZodOptional<z.ZodObject<{
        day: z.ZodISODate;
        rate: z.ZodNumber;
        annual: z.ZodNumber;
    }, z.core.$strip>>;
    id: z.ZodString;
}, z.core.$strip>;
export declare const rates: z.ZodObject<{
    USD: z.ZodNumber;
    EUR: z.ZodNumber;
    HKD: z.ZodNumber;
    JPY: z.ZodNumber;
}, z.core.$strip>;
export declare const defaults: {
    USD: number;
    EUR: number;
    HKD: number;
    JPY: number;
};
export declare const snapshot: z.ZodObject<{
    rows: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        category: z.ZodEnum<{
            "AI \u5DE5\u5177": "AI 工具";
            云基建: "云基建";
            影音: "影音";
            效率: "效率";
        }>;
        currency: z.ZodEnum<{
            CNY: "CNY";
            EUR: "EUR";
            HKD: "HKD";
            JPY: "JPY";
            USD: "USD";
        }>;
        amount: z.ZodNumber;
        period: z.ZodEnum<{
            季付: "季付";
            年付: "年付";
            月付: "月付";
        }>;
        next: z.ZodISODate;
        auto: z.ZodBoolean;
        review: z.ZodOptional<z.ZodObject<{
            lastUsed: z.ZodNullable<z.ZodISODate>;
            deadline: z.ZodISODate;
            alternative: z.ZodString;
        }, z.core.$strip>>;
        cancelled: z.ZodOptional<z.ZodObject<{
            day: z.ZodISODate;
            rate: z.ZodNumber;
            annual: z.ZodNumber;
        }, z.core.$strip>>;
        id: z.ZodString;
    }, z.core.$strip>>;
    rates: z.ZodObject<{
        USD: z.ZodNumber;
        EUR: z.ZodNumber;
        HKD: z.ZodNumber;
        JPY: z.ZodNumber;
    }, z.core.$strip>;
    today: z.ZodISODate;
}, z.core.$strip>;
export declare const assessInput: z.ZodObject<{
    id: z.ZodString;
    review: z.ZodObject<{
        lastUsed: z.ZodNullable<z.ZodISODate>;
        deadline: z.ZodISODate;
        alternative: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const markInput: z.ZodObject<{
    id: z.ZodString;
    done: z.ZodBoolean;
}, z.core.$strip>;
export type Billing = z.infer<typeof billing>;
export type Row = z.infer<typeof row>;
export type Review = z.infer<typeof review>;
export type Rates = z.infer<typeof rates>;
export type Snapshot = z.infer<typeof snapshot>;
export declare function shanghaiDay(now?: number): string;
export declare function daysUntil(date: string, today: string): number;
export declare const rateFor: (currency: Row['currency'], fx: Rates) => number;
export declare const monthly: (item: Billing, fx: Rates) => number;
export declare const minor: (n: number) => number;
export declare const money: (n: number) => string;
export declare const original: (item: Billing) => string;
export declare function summarize({ rows, rates, today }: Snapshot): {
    active: {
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
    due: {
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
    overdue: {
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
    breakdown: {
        category: "AI 工具" | "云基建" | "影音" | "效率";
        value: number;
    }[];
    total: number;
    pending: {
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
    history: {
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
    saved: number;
};
