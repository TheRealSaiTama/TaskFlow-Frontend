import React from 'react';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-10">
        {/* Navbar will go here */}
      </header>
      <main className="flex-grow pt-16"> {/* Add padding-top to account for fixed header */}
        {children}
      </main>
    </div>
  );
};

export default AppLayout;
