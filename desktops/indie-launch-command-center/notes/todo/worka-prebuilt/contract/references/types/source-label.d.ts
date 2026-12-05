import type { TodoListItem } from './list';
/** The page query supplies identities and current metadata; cards do no lookup. */
export declare function TodoSourceLabel({ item, iconsOnly, onOpenNote }: {
    item: Pick<TodoListItem, 'sources'>;
    iconsOnly?: boolean;
    onOpenNote?: (noteId: string) => void;
}): import("react").JSX.Element | null;
