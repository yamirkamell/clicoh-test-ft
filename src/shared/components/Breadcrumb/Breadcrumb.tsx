import React from 'react';
import Link from 'next/link';
import { BreadcrumbContainer, BreadcrumbItem, BreadcrumbSeparator } from './Breadcrumb.styled';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}


export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className }) => {
  return (
    <BreadcrumbContainer
      className={className}
      role="navigation"
      aria-label="Breadcrumb"
    >
      <ol style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0, padding: 0, listStyle: 'none' }}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <React.Fragment key={index}>
              <BreadcrumbItem>
                {isLast || !item.href ? (
                  <span aria-current="page">{item.label}</span>
                ) : (
                  <Link href={item.href}>{item.label}</Link>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator aria-hidden="true">/</BreadcrumbSeparator>}
            </React.Fragment>
          );
        })}
      </ol>
    </BreadcrumbContainer>
  );
};

