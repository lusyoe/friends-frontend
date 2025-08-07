import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "朋友动态",
  description: "朋友动态 By 青萍叙事",
};

// 自动切换主题的原生JS脚本
const themeScript = `
(function() {
  function updateThemeByTime() {
    var now = new Date();
    var hour = now.getHours();
    var isDark = hour < 6 || hour >= 18;
    var newTheme = isDark ? 'dark' : 'light';
    var root = document.documentElement;
    if (newTheme === 'dark') {
      root.style.setProperty('--background', '#181818');
      root.style.setProperty('--foreground', '#ededed');
      root.style.setProperty('--card-bg', '#18181b');
      root.style.setProperty('--card-border', '#3f3f46');
      root.style.setProperty('--timeline-line', '#6b7280');
      root.style.setProperty('--desc-color', '#fff');
      root.classList.add('dark');
    } else {
      root.style.setProperty('--background', '#ffffff');
      root.style.setProperty('--foreground', '#171717');
      root.style.setProperty('--card-bg', '#fff');
      root.style.setProperty('--card-border', '#e5e7eb');
      root.style.setProperty('--timeline-line', '#e5e7eb');
      root.style.setProperty('--desc-color', '#374151');
      root.classList.remove('dark');
    }
  }
  function getNextSwitchTime() {
    var now = new Date();
    var next = new Date(now);
    if (now.getHours() < 6) {
      next.setHours(6, 0, 0, 0);
    } else if (now.getHours() < 18) {
      next.setHours(18, 0, 0, 0);
    } else {
      next.setDate(next.getDate() + 1);
      next.setHours(6, 0, 0, 0);
    }
    return next.getTime() - now.getTime();
  }
  var timeoutId;
  function scheduleNextUpdate() {
    timeoutId = setTimeout(function() {
      updateThemeByTime();
      scheduleNextUpdate();
    }, getNextSwitchTime());
  }
  updateThemeByTime();
  scheduleNextUpdate();
  document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
      updateThemeByTime();
    }
  });
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
