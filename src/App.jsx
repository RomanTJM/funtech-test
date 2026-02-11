import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header/Header';
import NftSlider from './components/NftSlider/NftSlider';
import Footer from './components/Footer/Footer';

const ANIM_DURATION = 0.6;

function App() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const vw = window.innerWidth;
      setScale(vw > 1920 ? vw / 1920 : 1);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const style = scale > 1
    ? {
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
        width: '1920px',
        margin: '0 auto',
      }
    : {
        maxWidth: '1920px',
        margin: '0 auto',
      };

  return (
    <div className="app" style={style}>
      <Header animDuration={ANIM_DURATION} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <main>
          <NftSlider />
        </main>
        <Footer />
      </motion.div>
    </div>
  );
}

export default App;
