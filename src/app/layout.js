import "./globals.css"; // Sabse zaroori line ye hai!

export const metadata = {
  title: "Internship Dashboard",
  description: "Created with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
