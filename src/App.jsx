import { useState } from "react";

export default function App() {
    const [koyuTema, setKoyuTema] = useState(false);

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: koyuTema ? "#0f172a" : "#ffffff",
                color: koyuTema ? "#f8fafc" : "#111827",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "sans-serif",
                gap: "16px",
                padding: "24px",
                transition: "all 0.25s ease",
            }}
        >
            <h1>Bulut Bilişim Demo — Vercel &amp; Netlify</h1>
            <p>{koyuTema ? "Koyu Tema Aktif" : "Açık Tema Aktif"}</p>
            <button
                onClick={() => setKoyuTema((onceki) => !onceki)}
                style={{
                    padding: "10px 18px",
                    fontSize: "15px",
                    backgroundColor: koyuTema ? "#2563eb" : "#111827",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                }}
            >
                {koyuTema ? "Açık Temaya Geç" : "Koyu Temaya Geç"}
            </button>
        </div>
    );
}