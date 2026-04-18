import { useLenis } from '@/hooks/useLenis';
import { Cursor } from '@/components/Cursor/Cursor';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import { Hero } from '@/sections/Hero/Hero';
import { Clients } from '@/sections/Clients/Clients';
import { Services } from '@/sections/Services/Services';
import { Works } from '@/sections/Works/Works';
import { About } from '@/sections/About/About';
import { Contact } from '@/sections/Contact/Contact';
import styles from './App.module.css';

export default function App() {
  useLenis();
  return (
    <>
      <Cursor />
      <Header />
      <main className={styles.main}>
        <Hero />
        <Clients />
        <Services />
        <Works />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
