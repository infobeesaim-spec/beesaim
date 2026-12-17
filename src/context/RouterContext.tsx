import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type AppRoute =
  | '/'
  | '/find-jobs'
  | '/job-details'
  | '/services'
  | '/about'
  | '/legal'
  | '/candidate-login'
  | '/candidate-registration'
  | '/candidate-dashboard'
  | '/employer-login'
  | '/employer-registration'
  | '/employer-dashboard'
  | '/admin';

interface RouterContextValue {
  pathname: string;
  jobIdFromRoute: string | null;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function parseRoute(fullPath: string): { path: string; hash: string; jobId: string | null } {
  const [pathAndQuery, hashPart = ''] = fullPath.split('#');
  const [rawPath] = pathAndQuery.split('?');
  const normalized = rawPath === '' || rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');

  if (normalized.startsWith('/job-details/')) {
    const id = decodeURIComponent(normalized.slice('/job-details/'.length));
    return { path: '/job-details', hash: hashPart, jobId: id || null };
  }
  return { path: normalized, hash: hashPart, jobId: null };
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locationStr, setLocationStr] = useState(() => {
    return window.location.pathname + window.location.hash;
  });

  useEffect(() => {
    const onPopState = () => {
      setLocationStr(window.location.pathname + window.location.hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const parsed = parseRoute(locationStr);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith('/') ? to : `/${to}`;
    const nextParsed = parseRoute(target);
    const currentParsed = parseRoute(window.location.pathname + window.location.hash);

    if (window.location.pathname + window.location.hash !== target) {
      window.history.pushState({}, '', target);
    }
    setLocationStr(target);

    if (nextParsed.hash) {
      setTimeout(() => {
        const el = document.getElementById(nextParsed.hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else if (nextParsed.path !== currentParsed.path || nextParsed.jobId !== currentParsed.jobId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <RouterContext.Provider
      value={{
        pathname: parsed.path,
        jobIdFromRoute: parsed.jobId,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export const AppLink: React.FC<LinkProps> = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      onClick={(e) => {
        if (
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          rest.target === '_blank'
        ) {
          return;
        }
        e.preventDefault();
        onClick?.(e);
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
};
