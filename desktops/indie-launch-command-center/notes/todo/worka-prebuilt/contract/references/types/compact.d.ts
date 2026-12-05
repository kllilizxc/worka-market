import React from 'react';
import type { TodoCardItem } from './task-dialog';
export declare function TodoCompactRow({ item, running, onOpen, onConversation }: {
    item: Pick<TodoCardItem, 'title' | 'status' | 'sources' | 'sessionCount' | 'conclusion'>;
    running?: boolean;
    onOpen: (page?: 'history') => void;
    onConversation?: () => void;
}): React.JSX.Element;
export default function Compact(): React.JSX.Element;
