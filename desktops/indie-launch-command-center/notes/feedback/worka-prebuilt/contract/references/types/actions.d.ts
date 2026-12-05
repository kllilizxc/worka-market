import { z } from '@realiz3r/worka-runtime';
export { note } from './model';
export declare const overview: import("@realiz3r/worka-runtime").NoteOperation<undefined, z.ZodObject<{
    total: z.ZodNumber;
    channels: z.ZodNumber;
    topics: z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        topic: z.ZodString;
        high: z.ZodBoolean;
        rows: z.ZodArray<z.ZodObject<{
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
        }, z.core.$strip>>;
        delivery: z.ZodOptional<z.ZodObject<{
            status: z.ZodEnum<{
                pending: "pending";
                sent: "sent";
                unconfirmed: "unconfirmed";
            }>;
            todoId: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    todo: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, "query">;
export declare const bindTodo: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    noteId: z.ZodString;
}, z.core.$strip>, z.ZodBoolean, "mutation">;
export declare const add: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    channel: z.ZodString;
    quote: z.ZodString;
    sentiment: z.ZodEnum<{
        中性: "中性";
        正面: "正面";
        负面: "负面";
    }>;
    topic: z.ZodString;
    high: z.ZodBoolean;
    id: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodString, "mutation">;
export declare const track: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    key: z.ZodString;
    value: z.ZodObject<{
        status: z.ZodEnum<{
            pending: "pending";
            sent: "sent";
            unconfirmed: "unconfirmed";
        }>;
        todoId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    attempt: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>, z.ZodBoolean, "mutation">;
export declare const confirmTodo: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    key: z.ZodString;
    attempt: z.ZodNumber;
}, z.core.$strip>, z.ZodBoolean, "action">;
export declare const sendTodo: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    key: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    status: z.ZodEnum<{
        pending: "pending";
        sent: "sent";
        unconfirmed: "unconfirmed";
    }>;
    todoId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, "action">;
export declare const loadDemo: import("@realiz3r/worka-runtime").NoteOperation<undefined, z.ZodBoolean, "mutation">;
export declare const triggers: import("@realiz3r/worka-runtime").NoteTriggers;
