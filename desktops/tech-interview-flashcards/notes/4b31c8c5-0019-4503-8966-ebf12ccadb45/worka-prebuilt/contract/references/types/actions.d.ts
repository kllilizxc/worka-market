import { z } from '@realiz3r/worka-runtime';
export { note } from './model';
export declare const deck: import("@realiz3r/worka-runtime").NoteOperation<undefined, z.ZodArray<z.ZodObject<{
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
    id: z.ZodString;
}, z.core.$strip>>, "query">;
export declare const mastery: import("@realiz3r/worka-runtime").NoteOperation<undefined, z.ZodArray<z.ZodObject<{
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
}, z.core.$strip>>, "query">;
export declare const loadExamples: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    cards: z.ZodArray<z.ZodObject<{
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
        id: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, undefined, "mutation">;
export declare const gradeCard: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    id: z.ZodString;
    version: z.ZodNumber;
    grade: z.ZodEnum<{
        Again: "Again";
        Easy: "Easy";
        Good: "Good";
        Hard: "Hard";
    }>;
}, z.core.$strip>, z.ZodObject<{
    due: z.ZodNumber;
    interval: z.ZodNumber;
}, z.core.$strip>, "mutation">;
