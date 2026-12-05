import { z } from '@realiz3r/worka-runtime';
export { note } from './model';
export declare const read: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    today: z.ZodISODate;
}, z.core.$strip>, z.ZodObject<{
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
}, z.core.$strip>, "query">;
export declare const save: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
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
    id: z.ZodString;
}, z.core.$strip>, z.ZodString, "mutation">;
export declare const exchange: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    USD: z.ZodNumber;
    EUR: z.ZodNumber;
    HKD: z.ZodNumber;
    JPY: z.ZodNumber;
}, z.core.$strip>, z.ZodBoolean, "mutation">;
export declare const assess: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    id: z.ZodString;
    review: z.ZodObject<{
        lastUsed: z.ZodNullable<z.ZodISODate>;
        deadline: z.ZodISODate;
        alternative: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodBoolean, "mutation">;
export declare const mark: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    id: z.ZodString;
    done: z.ZodBoolean;
}, z.core.$strip>, z.ZodBoolean, "mutation">;
