import "./globals.css";

export const metadata = {
  title: "FIN ADVISORS BV",
  description: "Fiduciaire belge moderne à Bruxelles",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}