import { z } from '@realiz3r/worka-runtime';
/** Source identity and version, never a copy of the source's contents. */
export declare const followUpSourceSchema: z.ZodObject<{
    noteId: z.ZodString;
    recordId: z.ZodString;
    revision: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
    url: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const followUpBasisSchema: z.ZodObject<{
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
export declare const followUpNextSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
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
}, z.core.$strip>], "kind">;
export declare const followUpSchema: z.ZodObject<{
    ownerConnectionId: z.ZodString;
    version: z.ZodNumber;
    paused: z.ZodBoolean;
    pausedAt: z.ZodOptional<z.ZodNumber>;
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
    sources: z.ZodArray<z.ZodObject<{
        noteId: z.ZodString;
        recordId: z.ZodString;
        revision: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    evidence: z.ZodArray<z.ZodObject<{
        noteId: z.ZodString;
        recordId: z.ZodString;
        revision: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    next: z.ZodDiscriminatedUnion<[z.ZodObject<{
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
    }, z.core.$strip>], "kind">;
}, z.core.$strip>;
export type FollowUpSource = z.infer<typeof followUpSourceSchema>;
export type FollowUp = z.infer<typeof followUpSchema>;
