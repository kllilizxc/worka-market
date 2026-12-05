export declare const grades: readonly ['Again', 'Hard', 'Good', 'Easy'];
export type Grade = typeof grades[number];
export declare function nextReview(previousDays: number, grade: Grade, now: number): {
    interval: number;
    due: number;
};
