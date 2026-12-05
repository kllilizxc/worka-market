import { z } from '@realiz3r/worka-runtime';
export declare const note: import("@realiz3r/worka-runtime").NoteModel<{
    readonly subscriptions: {
        schema: z.ZodObject<{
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
    };
}, undefined, {}, z.ZodObject<{
    rates: z.ZodObject<{
        USD: z.ZodNumber;
        EUR: z.ZodNumber;
        HKD: z.ZodNumber;
        JPY: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>, {}>;
