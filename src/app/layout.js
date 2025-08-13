import "antd/dist/reset.css";
import "./globals.css";

export const metadata = {
  title: "Emergency Contacts",
  description: "Ant Design Quiz with animations",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
