import Link from 'next/link';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';

const LINKS = [
  { href: '/', label: 'Visão Geral' },
  { href: '/analytics', label: 'Relatórios' },
  { href: '/settings', label: 'Configurações' },
];

export function Layout({ children }: { children: ReactNode }) {
  const router = useRouter();
  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>BI Dashboard</h2>
        <nav className="nav">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={router.pathname === link.href ? 'ativo' : ''}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="conteudo">{children}</main>
    </div>
  );
}
