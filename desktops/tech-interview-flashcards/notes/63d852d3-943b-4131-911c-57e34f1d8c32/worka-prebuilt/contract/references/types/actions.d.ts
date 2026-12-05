import { z } from '@realiz3r/worka-runtime';
export { note } from './model';
export declare const bindDeck: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    noteId: z.ZodString;
}, z.core.$strip>, undefined, "mutation">;
export declare const readMastery: import("@realiz3r/worka-runtime").NoteOperation<undefined, z.ZodObject<{
    noteId: z.ZodString;
    rows: z.ZodArray<z.ZodObject<{
        module: z.ZodEnum<{
            动态规划: "动态规划";
            存储: "存储";
            并发: "并发";
            网络: "网络";
        }>;
        total: z.ZodNumber;
        assessed: z.ZodNumber;
        mastered: z.ZodNumber;
        wrong: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>, "action">;
