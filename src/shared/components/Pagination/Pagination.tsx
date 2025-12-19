import React from 'react';
import {
  PaginationContainer,
  PaginationLeft,
  PaginationRight,
  PagesContainer,
  PageButton,
  Ellipsis,
  ResultsInfo,
  ItemsPerPageSelect,
} from './Pagination.styled';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange?: (itemsPerPage: number) => void;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  className,
}) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    if (page !== currentPage && page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const getVisiblePages = () => {
    const maxVisible = 5;
    const pages: (number | string)[] = [];

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1, '...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...', totalPages);
      }
    }

    return pages;
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <PaginationContainer className={className} role="navigation" aria-label="Paginación">
      <PaginationLeft>
        <PageButton
          onClick={handlePrevious}
          disabled={currentPage === 1}
          aria-label="Página anterior"
          $iconOnly
        >
          ‹
        </PageButton>

        <PagesContainer>
          {getVisiblePages().map((page, index) => {
            if (page === '...') {
              return (
                <Ellipsis key={`ellipsis-${index}`}>...</Ellipsis>
              );
            }

            const pageNum = page as number;
            return (
              <PageButton
                key={pageNum}
                onClick={() => handlePageClick(pageNum)}
                $active={pageNum === currentPage}
                aria-label={`Ir a página ${pageNum}`}
                aria-current={pageNum === currentPage ? 'page' : undefined}
              >
                {pageNum}
              </PageButton>
            );
          })}
        </PagesContainer>

        <PageButton
          onClick={handleNext}
          disabled={currentPage === totalPages}
          aria-label="Página siguiente"
          $iconOnly
        >
          ›
        </PageButton>
      </PaginationLeft>

      <PaginationRight>
        <ResultsInfo>
          Resultados: {startItem} - {endItem} de {totalItems}
        </ResultsInfo>
        {onItemsPerPageChange && (
          <ItemsPerPageSelect
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            aria-label="Items por página"
          >
            <option value={12}>12</option>
            <option value={24}>24</option>
            <option value={48}>48</option>
            <option value={100}>100</option>
          </ItemsPerPageSelect>
        )}
      </PaginationRight>
    </PaginationContainer>
  );
};

