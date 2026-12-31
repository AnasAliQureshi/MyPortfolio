import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const ogSize = { width: 1200, height: 630 };

/** Social card: the headline beside a stack of red ledgers. */
export function renderCard(headline: string, detail: string) {
  const books = [0, 14, -10, 6, 20];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          background: "#121516",
          color: "#e4e3de",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700 }}>
          <div style={{ display: "flex", fontSize: 30 }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, letterSpacing: -2.5 }}>{headline}</div>
          <div style={{ display: "flex", fontSize: 27, lineHeight: 1.4, color: "#a3aaab" }}>{detail}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", width: 300 }}>
          {books.map((offset, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                width: 270 - i * 6,
                height: 72,
                marginTop: 5,
                marginLeft: offset,
                background: "#dcdad3",
                borderTop: "12px solid #b0271b",
                borderBottom: "12px solid #b0271b",
                borderLeft: "20px solid #b0271b",
              }}
            />
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
