import { z } from '@realiz3r/worka-runtime';
export { note } from './model';
export declare const completed: Readonly<import("@realiz3r/worka-runtime").NoteEvent<z.ZodObject<{
    goal: z.ZodString;
    kind: z.ZodEnum<{
        admin: "admin";
        core: "core";
    }>;
    link: z.ZodString;
    day: z.ZodString;
    start: z.ZodNumber;
    end: z.ZodNumber;
    seconds: z.ZodNumber;
    interruptions: z.ZodArray<z.ZodObject<{
        reason: z.ZodEnum<{
            会议: "会议";
            卡壳: "卡壳";
            消息: "消息";
        }>;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    demo: z.ZodOptional<z.ZodBoolean>;
    id: z.ZodString;
}, z.core.$strip>>>;
export declare const today: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    day: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    active: z.ZodNullable<z.ZodObject<{
        goal: z.ZodString;
        kind: z.ZodEnum<{
            admin: "admin";
            core: "core";
        }>;
        link: z.ZodString;
        preset: z.ZodUnion<readonly [z.ZodLiteral<25>, z.ZodLiteral<50>, z.ZodLiteral<90>]>;
        id: z.ZodString;
        start: z.ZodNumber;
        due: z.ZodNumber;
        interruptions: z.ZodArray<z.ZodObject<{
            reason: z.ZodEnum<{
                会议: "会议";
                卡壳: "卡壳";
                消息: "消息";
            }>;
            at: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    blocks: z.ZodArray<z.ZodObject<{
        goal: z.ZodString;
        kind: z.ZodEnum<{
            admin: "admin";
            core: "core";
        }>;
        link: z.ZodString;
        day: z.ZodString;
        start: z.ZodNumber;
        end: z.ZodNumber;
        seconds: z.ZodNumber;
        interruptions: z.ZodArray<z.ZodObject<{
            reason: z.ZodEnum<{
                会议: "会议";
                卡壳: "卡壳";
                消息: "消息";
            }>;
            at: z.ZodNumber;
        }, z.core.$strip>>;
        demo: z.ZodOptional<z.ZodBoolean>;
        id: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, "query">;
export declare const finish: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    status: z.ZodEnum<{
        "already-completed": "already-completed";
        completed: "completed";
        missing: "missing";
    }>;
}, z.core.$strip>, "mutation">;
export declare const start: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    goal: z.ZodString;
    kind: z.ZodEnum<{
        admin: "admin";
        core: "core";
    }>;
    link: z.ZodString;
    preset: z.ZodUnion<readonly [z.ZodLiteral<25>, z.ZodLiteral<50>, z.ZodLiteral<90>]>;
}, z.core.$strip>, z.ZodString, "mutation">;
export declare const mark: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    id: z.ZodString;
    reason: z.ZodEnum<{
        会议: "会议";
        卡壳: "卡壳";
        消息: "消息";
    }>;
}, z.core.$strip>, z.ZodNumber, "mutation">;
export declare const loadExamples: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    blocks: z.ZodArray<z.ZodObject<{
        goal: z.ZodString;
        kind: z.ZodEnum<{
            admin: "admin";
            core: "core";
        }>;
        link: z.ZodString;
        day: z.ZodString;
        start: z.ZodNumber;
        end: z.ZodNumber;
        seconds: z.ZodNumber;
        interruptions: z.ZodArray<z.ZodObject<{
            reason: z.ZodEnum<{
                会议: "会议";
                卡壳: "卡壳";
                消息: "消息";
            }>;
            at: z.ZodNumber;
        }, z.core.$strip>>;
        id: z.ZodString;
        demo: z.ZodLiteral<true>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodNumber, "mutation">;
