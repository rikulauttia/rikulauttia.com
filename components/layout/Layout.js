const Layout = ({ children }) => {
  return (
    <div>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <main id="main" className="wrap pb-10 md:pb-16">
        {children}
      </main>
    </div>
  );
};

export default Layout;
