export const Header = () => {
  const links = [
    { href: "#basics", label: "Basics" },
    { href: "#state", label: "useState" },
    { href: "#effect", label: "useEffect" },
    { href: "#together", label: "Together" },
  ];

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a
            href="#"
            className="logo">
            ⚛️ React Intro
          </a>

          <nav>
            <ul className="nav-list">
              {links.map((link) => (
                // Every item in a list needs a unique "key"
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};
