import Footer from './footerAdmin';
import type { ReactNode } from 'react';
import Sidebar from './menuAdmin';

interface MainTemplateProps {
  title: string;
  children: ReactNode;
}

export default function MainTemplate({ children }: MainTemplateProps) {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <main className="flex-1 h-full overflow-auto bg-gray-50 ml-16">
        <div className="min-h-[64px]" />

        <div className="pl-12 py-4 flex flex-col min-h-[calc(100vh-64px)]">
          <div className="flex-1">{children}</div>

          <div className="mt-4">
            <Footer />
          </div>
        </div>
      </main>
    </div>
  );
}