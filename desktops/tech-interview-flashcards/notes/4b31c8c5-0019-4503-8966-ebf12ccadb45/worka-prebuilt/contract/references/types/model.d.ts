import { z } from '@realiz3r/worka-runtime';
export declare const modules: readonly ['并发', '存储', '网络', '动态规划'];
export declare const gradeSchema: z.ZodEnum<{
    Again: "Again";
    Easy: "Easy";
    Good: "Good";
    Hard: "Hard";
}>;
export declare const cardSchema: z.ZodObject<{
    module: z.ZodEnum<{
        动态规划: "动态规划";
        存储: "存储";
        并发: "并发";
        网络: "网络";
    }>;
    title: z.ZodString;
    prompt: z.ZodString;
    hint: z.ZodString;
    answer: z.ZodArray<z.ZodString>;
    version: z.ZodNumber;
    interval: z.ZodNumber;
    due: z.ZodNumber;
    lastGrade: z.ZodNullable<z.ZodEnum<{
        Again: "Again";
        Easy: "Easy";
        Good: "Good";
        Hard: "Hard";
    }>>;
    missed: z.ZodBoolean;
}, z.core.$strip>;
export declare const note: import("@realiz3r/worka-runtime").NoteModel<{
    readonly cards: {
        schema: z.ZodObject<{
            module: z.ZodEnum<{
                动态规划: "动态规划";
                存储: "存储";
                并发: "并发";
                网络: "网络";
            }>;
            title: z.ZodString;
            prompt: z.ZodString;
            hint: z.ZodString;
            answer: z.ZodArray<z.ZodString>;
            version: z.ZodNumber;
            interval: z.ZodNumber;
            due: z.ZodNumber;
            lastGrade: z.ZodNullable<z.ZodEnum<{
                Again: "Again";
                Easy: "Easy";
                Good: "Good";
                Hard: "Hard";
            }>>;
            missed: z.ZodBoolean;
        }, z.core.$strip>;
    };
}, undefined, {}, undefined, {}>;
