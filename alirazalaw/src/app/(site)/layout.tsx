import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import WhatsAppButton from "@/components/layout/whatsapp-button";
import SmoothScroll from "@/components/layout/smooth-scroll";
import Cursor from "@/components/layout/cursor";
import { IntroProvider } from "@/components/layout/intro";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <IntroProvider>
      <SmoothScroll />
      <Cursor />
      <Navbar />
      {children}
      <Footer />
      <WhatsAppButton />
    </IntroProvider>
  );
}
