import { z } from '@realiz3r/worka-runtime';
export { note } from './model';
export declare const archiveBlock: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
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
}, z.core.$strip>, z.ZodObject<{
    added: z.ZodBoolean;
}, z.core.$strip>, "mutation">;
export declare const add: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    goal: z.ZodString;
    kind: z.ZodEnum<{
        admin: "admin";
        core: "core";
    }>;
    link: z.ZodString;
    day: z.ZodString;
    minutes: z.ZodNumber;
}, z.core.$strip>, z.ZodString, "mutation">;
export declare const week: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    offset: z.ZodDefault<z.ZodNumber>;
    day: z.ZodString;
    includeDemo: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    days: z.ZodArray<z.ZodObject<{
        day: z.ZodString;
        core: z.ZodNumber;
        admin: z.ZodNumber;
        items: z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>;
    core: z.ZodNumber;
    admin: z.ZodNumber;
    count: z.ZodNumber;
    summary: z.ZodString;
}, z.core.$strip>, "query">;
