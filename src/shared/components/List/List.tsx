import React, { ReactNode, useMemo } from 'react';
import { ListContainer, ListGrid, ListItem } from './List.styled';

export interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  keyExtractor: (item: T, index: number) => string | number;
  layout?: 'grid' | 'list';
  columns?: number | 'auto';
  className?: string;
  'data-testid'?: string;
}

export function List<T>({
  items,
  renderItem,
  keyExtractor,
  layout = 'grid',
  columns = 'auto',
  className,
  'data-testid': testId,
}: ListProps<T>) {
  const renderedItems = useMemo(
    () =>
      items.map((item, index) => (
        <ListItem key={keyExtractor(item, index)} layout={layout}>
          {renderItem(item, index)}
        </ListItem>
      )),
    [items, renderItem, keyExtractor, layout]
  );

  return (
    <ListContainer className={className} data-testid={testId}>
      <ListGrid layout={layout} columns={columns}>
        {renderedItems}
      </ListGrid>
    </ListContainer>
  );
}

