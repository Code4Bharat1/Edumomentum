import "./globals.css";

export const metadata = {
  title: "Edu-Momentum",
  description: "Edu-momentum",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
