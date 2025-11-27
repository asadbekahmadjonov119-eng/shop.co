import type { Metadata } from "next";
import "antd/dist/reset.css";

export const metadata: Metadata = {
  title: "E-commerce",
  description: "Real shop project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
