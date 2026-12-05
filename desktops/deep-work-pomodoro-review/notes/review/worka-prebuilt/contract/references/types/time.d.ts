export declare function dayAt(at: number): string;
export declare function clockAt(at: number): string;
export declare function dayStart(day: string): number;
export declare const dayMs = 86400000;
export declare function weekDays(now: number, offset: number): string[];
export declare const category: {
    core: string;
    admin: string;
};
export declare const minutes: (seconds: number) => number;
export declare const duration: (seconds: number) => string;
