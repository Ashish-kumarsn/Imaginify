import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="auth flex min-h-screen items-center justify-center bg-dark-1 text-white px-4">
      {children}
    </main>
  );
};

export default Layout;
