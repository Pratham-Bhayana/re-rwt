"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 40 }}>
        <h1 style={{ fontSize: 24, marginBottom: 12 }}>Something went wrong</h1>
        <p style={{ color: "#52525b", marginBottom: 20 }}>{error.message}</p>
        <button
          type="button"
          onClick={reset}
          style={{
            background: "#0a0a0c",
            color: "#fff",
            border: 0,
            borderRadius: 10,
            padding: "10px 16px",
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
