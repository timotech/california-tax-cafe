import "./globals.css";

export const metadata = {
  title: "California Tax & Accounting Cafe LLC",
  description: "For your tax, accounting, Itin, and payroll needs in CA",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
