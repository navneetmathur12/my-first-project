import "./globals.css";
import "./style.css";
import Sidebar from "./common/sidebar";
import Topbar from "./common/topbar";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="ves_main">
          <Sidebar />
          <Topbar />
          {children}
        </div>



      </body>
    </html>
  );
}
