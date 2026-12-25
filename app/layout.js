export const metadata = { title: "Vinted Helfer" };

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body
        style={{
          margin: 0,
          background: "#0a0a0a",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <style>{`
          * { box-sizing: border-box; }
          .card { background: #111; border: 1px solid #a855f7; border-radius: 16px; padding: 20px; margin-bottom: 20px; box-shadow: 0 0 18px rgba(168,85,247,0.35); }
          .btn { background: #a855f7; color: #fff; border: none; border-radius: 12px; padding: 14px 22px; font-size: 16px; font-weight: 600; cursor: pointer; box-shadow: 0 0 16px rgba(168,85,247,0.6); }
          .btn:disabled { opacity: 0.4; cursor: not-allowed; box-shadow: none; }
          .field { width: 100%; background: #0a0a0a; color: #fff; border: 1px solid #a855f7; border-radius: 12px; padding: 12px; font-size: 15px; }
          .accent { color: #c084fc; }
          input[type=file] { color: #fff; }
        `}</style>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: 20 }}>{children}</div>
      </body>
    </html>
  );
}
