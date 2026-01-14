const Footer = ({ year, companyName }) => {
  return (
    <footer style={{ textAlign: 'center', padding: '20px', borderTop: '1px solid #eee', marginTop: '20px' }}>
      <p>&copy; {year} {companyName}. All rights reserved.</p>
    </footer>
  );
};

export default Footer;