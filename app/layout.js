import "./globals.css";

export const metadata = {
  title: "Todo App",
  description: "A React todo app built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
