import { z } from '@realiz3r/worka-runtime';
export { followUpRequested } from './follow-up-events';
export declare const claimFollowUp: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    itemId: z.ZodOptional<z.ZodString>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    workKind: z.ZodOptional<z.ZodEnum<{
        answer: "answer";
        change: "change";
    }>>;
    ownerConnectionId: z.ZodString;
    source: z.ZodObject<{
        noteId: z.ZodString;
        recordId: z.ZodString;
        revision: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    references: z.ZodOptional<z.ZodArray<z.ZodObject<{
        noteId: z.ZodString;
        recordId: z.ZodString;
        revision: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    basis: z.ZodObject<{
        kind: z.ZodEnum<{
            assignment: "assignment";
            commitment: "commitment";
            "direct-request": "direct-request";
            "user-request": "user-request";
        }>;
        description: z.ZodString;
        reference: z.ZodObject<{
            noteId: z.ZodString;
            recordId: z.ZodString;
            revision: z.ZodString;
            label: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    deliverable: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    itemId: z.ZodString;
    revision: z.ZodString;
    version: z.ZodNumber;
    ownerConnectionId: z.ZodString;
    claimed: z.ZodBoolean;
    updated: z.ZodBoolean;
    paused: z.ZodBoolean;
}, z.core.$strip>, "mutation">;
/** The scheduler invokes the original note mutation; no parallel timer queue. */
export declare const followUpDue: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    itemId: z.ZodString;
    version: z.ZodNumber;
    at: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    fired: z.ZodBoolean;
}, z.core.$strip>, "mutation">;
export declare const recordFollowUp: import("@realiz3r/worka-runtime").NoteOperation<z.ZodObject<{
    itemId: z.ZodString;
    expectedRevision: z.ZodString;
    next: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"ready">;
        description: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"waiting">;
        description: z.ZodString;
        source: z.ZodObject<{
            noteId: z.ZodString;
            recordId: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        at: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"review">;
        description: z.ZodString;
        at: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"decision">;
        description: z.ZodString;
        decisionId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"done">;
        description: z.ZodString;
    }, z.core.$strip>], "kind">>;
    paused: z.ZodOptional<z.ZodBoolean>;
    deliverable: z.ZodOptional<z.ZodString>;
    evidence: z.ZodOptional<z.ZodArray<z.ZodObject<{
        noteId: z.ZodString;
        recordId: z.ZodString;
        revision: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    conclusion: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    itemId: z.ZodString;
    revision: z.ZodString;
    version: z.ZodNumber;
    ownerConnectionId: z.ZodString;
    claimed: z.ZodBoolean;
    updated: z.ZodBoolean;
    paused: z.ZodBoolean;
}, z.core.$strip>, "mutation">;
