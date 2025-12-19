import React, { ReactNode } from 'react';
import { DetailContainer, DetailHeader, DetailTitle, DetailMeta, DetailContent, ActionsWrapper } from './Detail.styled';

export interface DetailProps {
  title: string;
  children: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export const Detail: React.FC<DetailProps> = ({
  title,
  children,
  meta,
  actions,
  className,
}) => {
  return (
    <DetailContainer className={className} role="article">
      <DetailHeader>
        <DetailTitle>{title}</DetailTitle>
        {meta && <DetailMeta>{meta}</DetailMeta>}
        {actions && <ActionsWrapper>{actions}</ActionsWrapper>}
      </DetailHeader>
      <DetailContent>{children}</DetailContent>
    </DetailContainer>
  );
};

