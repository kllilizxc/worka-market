import { z } from '@realiz3r/worka-runtime';
export declare const sentiment: z.ZodEnum<{
    中性: "中性";
    正面: "正面";
    负面: "负面";
}>;
export declare const feedback: z.ZodObject<{
    channel: z.ZodString;
    quote: z.ZodString;
    sentiment: z.ZodEnum<{
        中性: "中性";
        正面: "正面";
        负面: "负面";
    }>;
    topic: z.ZodString;
    high: z.ZodBoolean;
}, z.core.$strip>;
export declare const row: z.ZodObject<{
    channel: z.ZodString;
    quote: z.ZodString;
    sentiment: z.ZodEnum<{
        中性: "中性";
        正面: "正面";
        负面: "负面";
    }>;
    topic: z.ZodString;
    high: z.ZodBoolean;
    id: z.ZodString;
}, z.core.$strip>;
export declare const delivery: z.ZodObject<{
    status: z.ZodEnum<{
        pending: "pending";
        sent: "sent";
        unconfirmed: "unconfirmed";
    }>;
    todoId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const note: import("@realiz3r/worka-runtime").NoteModel<{
    readonly feedback: {
        schema: z.ZodObject<{
            channel: z.ZodString;
            quote: z.ZodString;
            sentiment: z.ZodEnum<{
                中性: "中性";
                正面: "正面";
                负面: "负面";
            }>;
            topic: z.ZodString;
            high: z.ZodBoolean;
        }, z.core.$strip>;
    };
    readonly deliveries: {
        readonly schema: z.ZodObject<{
            status: z.ZodEnum<{
                pending: "pending";
                sent: "sent";
                unconfirmed: "unconfirmed";
            }>;
            todoId: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        readonly scope: "cache";
    };
}, undefined, {}, undefined, {
    readonly todo: import("@realiz3r/worka-runtime").BindingDeclaration<"note", string, boolean>;
}>;
export declare const topicKey: (topic: string) => string;
