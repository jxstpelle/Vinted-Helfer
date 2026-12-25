export const metadata = { title: "Vinted Helfer" };

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body style={{ fontFamily: "sans-serif", maxWidth: 700, margin: "40px auto", padding: 16 }}>
        {children}
      </body>
    </html>
  );
}
