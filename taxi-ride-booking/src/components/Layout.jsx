import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Container from "./Container";
import styles from "./Layout.module.css";

function Layout() {
  return (
    <div className={styles.pageShell}>
      <Navbar />
      <main className={styles.mainContent} id="main-content">
        <Container>
          <Outlet />
        </Container>
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
