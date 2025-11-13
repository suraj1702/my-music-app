import "./globals.css";
import {Providers} from "../redux/providers";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Music App",
  description: "Music CRUD using Next.js 14",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
