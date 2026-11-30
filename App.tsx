import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import PageHome from '@/pages/PageHome';
import PageOrigins from '@/pages/PageOrigins';
import PageMilieu from '@/pages/PageMilieu';
import PageConcepts from '@/pages/PageConcepts';
import PageLimitations from '@/pages/PageLimitations';
import PageBibliographies from '@/pages/PageBibliographies';
import PageScenario from '@/pages/PageScenario';
import PageReferences from '@/pages/PageReferences';
import { pages, getPage } from '@/pages';

const routes: Record<string, React.ReactNode> = {
  '/': <PageHome />,
  '/origins': <PageOrigins />,
  '/milieu': <PageMilieu />,
  '/concepts': <PageConcepts />,
  '/limitations': <PageLimitations />,
  '/bibliographies': <PageBibliographies />,
  '/scenario': <PageScenario />,
  '/references': <PageReferences />,
};

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return getPage(hash) ? hash : '/';
}

export default function App() {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const onHashChange = () => setPath(currentPath());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (target: string) => {
    if (target === path) return;
    window.location.hash = target;
  };

  return (
    <Layout path={path} onNavigate={navigate}>
      {routes[path] ?? routes['/']}
    </Layout>
  );
}
