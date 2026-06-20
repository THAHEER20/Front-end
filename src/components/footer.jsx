import "../index.css";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="footer">
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>© {year} MERN Bootcamp</div>
        <div>
          <a href="mailto:deepak_kurapati@srmap.edu.in">deepak_kurapati@srmap.edu.in</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
