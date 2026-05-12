
export const metadata = {
  title: "RaidVault",
  description: "Futuristic AI Platform"
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
