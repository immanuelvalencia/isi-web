export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>&copy; {year} Intelligent Systems Innovation. All rights reserved.</p>
      <div>
        <a href="mailto:hello@example.com">hello@example.com</a>
        <a href="tel:+10000000000">+1 000 000 0000</a>
      </div>
    </footer>
  );
}
