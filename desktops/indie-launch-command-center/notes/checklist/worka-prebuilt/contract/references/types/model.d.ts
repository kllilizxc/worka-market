import { z } from '@realiz3r/worka-runtime';
export declare const group: z.ZodEnum<{
    备份回滚: "备份回滚";
    支付闭环: "支付闭环";
    法务隐私: "法务隐私";
    落地页文案: "落地页文案";
    首屏性能: "首屏性能";
}>;
export declare const item: z.ZodObject<{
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
}, z.core.$strip>;
export declare const row: z.ZodObject<{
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
}, z.core.$strip>;
export declare const note: import("@realiz3r/worka-runtime").NoteModel<{
    readonly items: {
        schema: z.ZodObject<{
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
        }, z.core.$strip>;
    };
}, undefined, {}, undefined, {}>;
