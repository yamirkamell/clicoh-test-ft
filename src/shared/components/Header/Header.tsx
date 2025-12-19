'use client';

import React, { memo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiDocumentText, HiStar } from 'react-icons/hi';
import {
  HeaderContainer,
  HeaderContent,
  Logo,
  Nav,
  NavLink,
  NavIcon,
  NavText,
} from './Header.styled';

export interface HeaderProps {
  title?: string;
}

export const Header = memo<HeaderProps>(
  ({ title = 'ClicOH-Test' }) => {
    const pathname = usePathname();
    
    return (
      <HeaderContainer role="banner">
        <HeaderContent>
          <Link href="/posts" aria-label="Ir a Posts">
            <Logo>{title}</Logo>
          </Link>
          
          <Nav role="navigation" aria-label="Navegación principal">
            <NavLink 
              href="/posts" 
              $active={pathname === '/posts' || pathname.startsWith('/posts/')}
              aria-current={pathname === '/posts' || pathname.startsWith('/posts/') ? 'page' : undefined}
              aria-label="Posts"
            >
              <NavIcon>
                <HiDocumentText />
              </NavIcon>
              <NavText>Posts</NavText>
            </NavLink>
            <NavLink 
              href="/favorites" 
              $active={pathname === '/favorites'}
              aria-current={pathname === '/favorites' ? 'page' : undefined}
              aria-label="Favoritos"
            >
              <NavIcon>
                <HiStar />
              </NavIcon>
              <NavText>Favoritos</NavText>
            </NavLink>
          </Nav>
        </HeaderContent>
      </HeaderContainer>
    );
  }
);

Header.displayName = 'Header';
