import dynamic from 'next/dynamic';

export const LazyErrorState = dynamic(
  () => import('@/shared/components/ErrorState').then((mod) => ({ default: mod.ErrorState })),
  {
    loading: () => <div>Cargando...</div>,
    ssr: true,
  }
);

export const LazyEmptyState = dynamic(
  () => import('@/shared/components/EmptyState').then((mod) => ({ default: mod.EmptyState })),
  {
    loading: () => <div>Cargando...</div>,
    ssr: true,
  }
);

export const LazyLoadingState = dynamic(
  () => import('@/shared/components/LoadingState').then((mod) => ({ default: mod.LoadingState })),
  {
    loading: () => <div>Cargando...</div>,
    ssr: true,
  }
);

export const LazyBreadcrumb = dynamic(
  () => import('@/shared/components/Breadcrumb').then((mod) => ({ default: mod.Breadcrumb })),
  {
    loading: () => <div>Cargando navegación...</div>,
    ssr: true,
  }
);

