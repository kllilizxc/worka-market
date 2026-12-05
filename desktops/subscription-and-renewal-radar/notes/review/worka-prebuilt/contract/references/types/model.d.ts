export declare const note: import("@realiz3r/worka-runtime").NoteModel<{
    readonly previewRows: {
        readonly schema: import("zod").ZodObject<{
            name: import("zod").ZodString;
            category: import("zod").ZodEnum<{
                "AI \u5DE5\u5177": "AI 工具";
                云基建: "云基建";
                影音: "影音";
                效率: "效率";
            }>;
            currency: import("zod").ZodEnum<{
                CNY: "CNY";
                EUR: "EUR";
                HKD: "HKD";
                JPY: "JPY";
                USD: "USD";
            }>;
            amount: import("zod").ZodNumber;
            period: import("zod").ZodEnum<{
                季付: "季付";
                年付: "年付";
                月付: "月付";
            }>;
            next: import("zod").ZodISODate;
            auto: import("zod").ZodBoolean;
            review: import("zod").ZodOptional<import("zod").ZodObject<{
                lastUsed: import("zod").ZodNullable<import("zod").ZodISODate>;
                deadline: import("zod").ZodISODate;
                alternative: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
            cancelled: import("zod").ZodOptional<import("zod").ZodObject<{
                day: import("zod").ZodISODate;
                rate: import("zod").ZodNumber;
                annual: import("zod").ZodNumber;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>;
        readonly scope: "cache";
    };
}, undefined, {}, undefined, {
    readonly ledger: import("@realiz3r/worka-runtime").BindingDeclaration<"note", string, boolean>;
}>;
