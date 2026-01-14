const Header = ({ title, links }) => {
  return (
    <header style={{ padding: '1rem', backgroundColor: '#282c34', color: 'white' }}>
      <h1>{title}</h1>
      <nav>
        {links.map((link, index) => (
          <a key={index} href={link.url} style={{ margin: '0 10px', color: 'white', textDecoration: 'none' }}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Header;