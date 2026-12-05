import { z } from '@realiz3r/worka-runtime';
export { note } from './model';
export declare const overview: import("@realiz3r/worka-runtime").NoteOperation<undefined, z.ZodObject<{
    items: z.ZodArray<z.ZodObject<{
        group: z.ZodEnum<{
            备份回滚: "备份回滚";
            支付闭环: "支付闭环";
            法务隐私: "法务隐私";
            落地页文案: "落地页文案";
            首屏性能: "首屏性能";
        }>;
        title: z.ZodString;
        detail: z.ZodString;
        done: z.ZodBoolean;
        id: z.ZodString;
    }, z.core.$strip>>;
    total: z.ZodNumber;
    done: z.ZodNumber;
    percent: z.ZodNumber;
}, z.core.$strip>, "query">;
export declare const add: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    group: z.ZodEnum<{
        备份回滚: "备份回滚";
        支付闭环: "支付闭环";
        法务隐私: "法务隐私";
        落地页文案: "落地页文案";
        首屏性能: "首屏性能";
    }>;
    title: z.ZodString;
    detail: z.ZodString;
    id: z.ZodOptional<z.ZodString>;
    done: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodString, "mutation">;
export declare const setDone: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    id: z.ZodString;
    done: z.ZodBoolean;
}, z.core.$strip>, z.ZodBoolean, "mutation">;
export declare const loadDemo: import("@realiz3r/worka-runtime").NoteOperation<undefined, z.ZodBoolean, "mutation">;
export declare const triggers: import("@realiz3r/worka-runtime").NoteTriggers;
