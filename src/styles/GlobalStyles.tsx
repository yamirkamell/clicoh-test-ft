'use client';

import { createGlobalStyle } from 'styled-components';

/**
 * GlobalStyles Component
 * 
 * Aplica estilos globales y reset CSS a toda la aplicación.
 * 
 * Incluye:
 * - Reset CSS moderno (normalize + custom reset)
 * - Estilos base para elementos HTML
 * - Variables CSS para el tema
 * - Tipografía base
 * - Estilos de scrollbar personalizados
 * 
 * Este componente debe ser renderizado una sola vez en el layout raíz.
 */
export const GlobalStyles = createGlobalStyle`
  /* ============================================
     CSS Reset y Normalización
     ============================================ */
  
  /* Box-sizing reset */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  /* HTML y Body */
  html {
    /* Suaviza el scroll en navegadores que lo soportan */
    scroll-behavior: smooth;
    
    /* Mejora la renderización de fuentes */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    
    /* Prevenir ajuste de texto en iOS */
    -webkit-text-size-adjust: 100%;
  }
  
  body {
    /* Fuente base */
    font-family: ${props => props.theme.typography.fontFamily.sans};
    font-size: ${props => props.theme.typography.fontSize.base};
    font-weight: ${props => props.theme.typography.fontWeight.normal};
    line-height: ${props => props.theme.typography.lineHeight.normal};
    
    /* Colores base */
    color: ${props => props.theme.colors.text};
    background-color: ${props => props.theme.colors.background};
    
    /* Mejora de rendimiento */
    text-rendering: optimizeLegibility;
    
    /* Prevenir selección de texto accidental en móviles */
    -webkit-tap-highlight-color: transparent;
  }
  
  /* ============================================
     Elementos HTML Base
     ============================================ */
  
  /* Títulos */
  h1, h2, h3, h4, h5, h6 {
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    line-height: ${props => props.theme.typography.lineHeight.tight};
    color: ${props => props.theme.colors.text};
    margin: 0;
  }
  
  h1 {
    font-size: ${props => props.theme.typography.fontSize['4xl']};
  }
  
  h2 {
    font-size: ${props => props.theme.typography.fontSize['3xl']};
  }
  
  h3 {
    font-size: ${props => props.theme.typography.fontSize['2xl']};
  }
  
  h4 {
    font-size: ${props => props.theme.typography.fontSize.xl};
  }
  
  h5 {
    font-size: ${props => props.theme.typography.fontSize.lg};
  }
  
  h6 {
    font-size: ${props => props.theme.typography.fontSize.base};
  }
  
  /* Párrafos */
  p {
    margin: 0;
    line-height: ${props => props.theme.typography.lineHeight.relaxed};
  }
  
  /* Enlaces */
  a {
    color: ${props => props.theme.colors.primary};
    text-decoration: none;
    transition: color ${props => props.theme.transitions.fast};
    
    &:hover {
      color: ${props => props.theme.colors.primaryDark};
    }
    
    &:focus-visible {
      outline: 2px solid ${props => props.theme.colors.primary};
      outline-offset: 2px;
      border-radius: ${props => props.theme.borderRadius.sm};
    }
  }
  
  /* Listas */
  ul, ol {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  
  /* Imágenes */
  img,
  picture,
  video,
  canvas,
  svg {
    display: block;
    max-width: 100%;
    height: auto;
  }
  
  /* Botones */
  button {
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
    color: inherit;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    
    &:focus-visible {
      outline: 2px solid ${props => props.theme.colors.primary};
      outline-offset: 2px;
    }
    
    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }
  
  /* Inputs */
  input,
  textarea,
  select {
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
    color: inherit;
    border: none;
    background: none;
    
    &:focus {
      outline: none;
    }
    
    &:focus-visible {
      outline: 2px solid ${props => props.theme.colors.primary};
      outline-offset: 2px;
    }
  }
  
  /* Tablas */
  table {
    border-collapse: collapse;
    border-spacing: 0;
  }
  
  /* ============================================
     Utilidades y Mejoras
     ============================================ */
  
  /* Scrollbar personalizado (Webkit) */
  ::-webkit-scrollbar {
    width: 12px;
    height: 12px;
  }
  
  ::-webkit-scrollbar-track {
    background: ${props => props.theme.colors.gray100};
  }
  
  ::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.gray400};
    border-radius: ${props => props.theme.borderRadius.full};
    
    &:hover {
      background: ${props => props.theme.colors.gray500};
    }
  }
  
  /* Scrollbar para Firefox */
  * {
    scrollbar-width: thin;
    scrollbar-color: ${props => props.theme.colors.gray400} ${props => props.theme.colors.gray100};
  }
  
  /* Selección de texto */
  ::selection {
    background-color: ${props => props.theme.colors.primary};
    color: ${props => props.theme.colors.white};
  }
  
  /* Prevenir zoom en inputs en iOS */
  @media screen and (max-width: ${props => props.theme.breakpoints.md}) {
    input[type="color"],
    input[type="date"],
    input[type="datetime"],
    input[type="datetime-local"],
    input[type="email"],
    input[type="month"],
    input[type="number"],
    input[type="password"],
    input[type="search"],
    input[type="tel"],
    input[type="text"],
    input[type="time"],
    input[type="url"],
    input[type="week"],
    select:focus,
    textarea {
      font-size: 16px !important;
    }
  }
  
  /* ============================================
     Accesibilidad
     ============================================ */
  
  /* Ocultar elementos visualmente pero mantenerlos accesibles */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }
  
  /* Reducir animaciones para usuarios que lo prefieren */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

