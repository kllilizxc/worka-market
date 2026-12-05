import { z } from '@realiz3r/worka-runtime';
export declare const goal: z.ZodString;
export declare const kind: z.ZodEnum<{
    admin: "admin";
    core: "core";
}>;
export declare const link: z.ZodString;
export declare const reason: z.ZodEnum<{
    会议: "会议";
    卡壳: "卡壳";
    消息: "消息";
}>;
export declare const interruption: z.ZodObject<{
    reason: z.ZodEnum<{
        会议: "会议";
        卡壳: "卡壳";
        消息: "消息";
    }>;
    at: z.ZodNumber;
}, z.core.$strip>;
export declare const block: z.ZodObject<{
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
}, z.core.$strip>;
export declare const row: z.ZodObject<{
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
}, z.core.$strip>;
export declare const preset: z.ZodUnion<readonly [z.ZodLiteral<25>, z.ZodLiteral<50>, z.ZodLiteral<90>]>;
export declare const setup: z.ZodObject<{
    goal: z.ZodString;
    kind: z.ZodEnum<{
        admin: "admin";
        core: "core";
    }>;
    link: z.ZodString;
    preset: z.ZodUnion<readonly [z.ZodLiteral<25>, z.ZodLiteral<50>, z.ZodLiteral<90>]>;
}, z.core.$strip>;
export declare const activeBlock: z.ZodObject<{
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
}, z.core.$strip>;
export declare const note: import("@realiz3r/worka-runtime").NoteModel<{
    readonly identities: {
        readonly scope: "cache";
        readonly schema: z.ZodObject<{
            start: z.ZodNumber;
        }, z.core.$strip>;
    };
    readonly blocks: {
        readonly schema: z.ZodObject<{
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
        }, z.core.$strip>;
        readonly indexes: readonly [readonly ["day"]];
    };
}, undefined, {}, z.ZodObject<{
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
}, z.core.$strip>, {}>;
