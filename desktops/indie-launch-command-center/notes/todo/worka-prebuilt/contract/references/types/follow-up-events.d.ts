import { z } from '@realiz3r/worka-runtime';
import { type TodoItem } from './model';
import type { WriteContext } from './state';
export declare const activeFollowUp: (item: TodoItem) => boolean;
export declare const followUpUserRequest: (ctx: Pick<WriteContext, 'caller'>) => boolean;
type FollowUpReason = 'claimed' | 'evidence' | 'due' | 'resume' | 'result';
export declare const followUpRequested: Readonly<import("@realiz3r/worka-runtime").NoteEvent<z.ZodObject<{
    itemId: z.ZodString;
    title: z.ZodString;
    revision: z.ZodString;
    version: z.ZodNumber;
    ownerConnectionId: z.ZodString;
    reason: z.ZodEnum<{
        claimed: "claimed";
        due: "due";
        evidence: "evidence";
        result: "result";
        resume: "resume";
    }>;
}, z.core.$strip>>>;
export declare function wakeFollowUp(ctx: WriteContext, item: TodoItem, revision: string, reason: FollowUpReason): Promise<void>;
/** Worker results, unlike the coordinator's own writeback, warrant another check. */
export declare function withFollowUpResult(ctx: WriteContext, item: TodoItem, receipt?: boolean): TodoItem;
export {};
