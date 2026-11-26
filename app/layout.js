import { Inter, Familjen_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-familjen",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "The Middle Manager (TMM) | Alister Greene Consulting",
  description:
    "Equip your mid-level leaders with the strategic mindset, cross-functional agility, and team execution power required to turn corporate strategies into measurable performance.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${familjen.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="font-sans bg-white text-[#051408] antialiased selection:bg-[#93E360] selection:text-[#051408]">
        {children}
      </body>
    </html>
  );
}
