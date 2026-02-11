import { useEffect, useState, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, useMotionValue, animate } from 'framer-motion';
import { fetchNfts } from '../../store/nftSlice';
import NftCard from '../NftCard/NftCard';
import './NftSlider.scss';

const ANIMATION_DURATION = 0.5;
const ANIMATION_EASE = [0.25, 0.1, 0.25, 1];
const DRAG_ELASTIC = 0.05;

const BREAKPOINT_MOBILE = 480;
const BREAKPOINT_TABLET = 768;

const GAP_MOBILE = 16;
const GAP_DESKTOP = 40;

const MOBILE_CARD_RATIO = 0.56;
const SIDE_PADDING_MAX = 143;
const SIDE_PADDING_MIN = 24;

function getCardsPerView(width) {
  if (width <= BREAKPOINT_MOBILE) return 1;
  if (width <= BREAKPOINT_TABLET) return 2;
  return 4;
}

function NftSlider() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.nft);

  const [cardsPerView, setCardsPerView] = useState(() =>
    getCardsPerView(window.innerWidth),
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);

  const x = useMotionValue(0);
  const viewportRef = useRef(null);
  const isAnimating = useRef(false);

  const isMobile = cardsPerView === 1;
  const cardGap = isMobile ? GAP_MOBILE : GAP_DESKTOP;
  const len = items.length;

  useEffect(() => {
    dispatch(fetchNfts());
  }, [dispatch]);

  const getSidePadding = useCallback(() => {
    if (isMobile) return 0;
    const w = viewportRef.current?.offsetWidth ?? window.innerWidth;
    if (w >= 1920) return SIDE_PADDING_MAX;
    if (cardsPerView <= 2) return SIDE_PADDING_MIN;
    return Math.max(SIDE_PADDING_MIN, Math.min(SIDE_PADDING_MAX, w * 0.075));
  }, [isMobile, cardsPerView]);

  const calcSlideWidth = useCallback(() => {
    if (!viewportRef.current) return 0;
    const viewportW = viewportRef.current.offsetWidth;
    const sidePadding = getSidePadding();
    const contentW = viewportW - sidePadding * 2;

    if (isMobile) return contentW * MOBILE_CARD_RATIO;
    return (contentW - cardGap * (cardsPerView - 1)) / cardsPerView;
  }, [isMobile, cardsPerView, cardGap, getSidePadding]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleResize = () => {
      setCardsPerView(getCardsPerView(viewport.offsetWidth));
      const sw = calcSlideWidth();
      if (sw > 0) setSlideWidth(sw);
    };

    requestAnimationFrame(handleResize);

    const observer = new ResizeObserver(handleResize);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [calcSlideWidth]);

  const slideStep = slideWidth + cardGap;

  const extendedItems = len > 0 ? [...items, ...items, ...items] : [];

  const toMiddle = useCallback((idx) => idx + len, [len]);

  const getXForExtIndex = useCallback(
    (extIdx) => {
      const offset = extIdx * slideStep;

      if (isMobile && viewportRef.current) {
        return (viewportRef.current.offsetWidth - slideWidth) / 2 - offset;
      }

      return getSidePadding() - offset;
    },
    [slideStep, isMobile, slideWidth, getSidePadding],
  );

  const goTo = useCallback(
    (extIdx) => {
      if (len === 0 || isAnimating.current) return;
      isAnimating.current = true;

      animate(x, getXForExtIndex(extIdx), {
        type: 'tween',
        duration: ANIMATION_DURATION,
        ease: ANIMATION_EASE,
        onComplete: () => {
          const normalIdx = ((extIdx % len) + len) % len;
          const middleExtIdx = toMiddle(normalIdx);

          if (extIdx !== middleExtIdx) {
            x.set(getXForExtIndex(middleExtIdx));
          }

          setCurrentIndex(normalIdx);
          isAnimating.current = false;
        },
      });
    },
    [len, getXForExtIndex, x, toMiddle],
  );

  const handlePrev = () => goTo(toMiddle(currentIndex) - 1);
  const handleNext = () => goTo(toMiddle(currentIndex) + 1);

  const handleDragStart = () => {
    isAnimating.current = false;
  };

  const handleDragEnd = (_, info) => {
    const { x: offsetX } = info.offset;
    const { x: velocityX } = info.velocity;

    const dragDistance = Math.abs(offsetX) + Math.abs(velocityX) * 0.3;
    let slides = Math.round(dragDistance / slideStep);
    slides = Math.max(slides, Math.abs(offsetX) > slideWidth / 4 ? 1 : 0);
    slides = Math.min(slides, len - 1);

    const direction = offsetX > 0 ? -1 : 1; 
    goTo(toMiddle(currentIndex) + direction * slides);
  };

  useEffect(() => {
    if (len > 0 && slideWidth > 0) {
      requestAnimationFrame(() => {
        x.set(getXForExtIndex(toMiddle(currentIndex)));
      });
    }
  }, [len, slideWidth, getXForExtIndex, toMiddle]);

  const activeExtendedIndex = toMiddle(currentIndex);

  if (loading) {
    return (
      <section className="nft-slider">
        <div className="nft-slider__inner">
          <h2 className="nft-slider__title">Weekly - Top NFT</h2>
          <div className="nft-slider__loading">Загрузка...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="nft-slider">
        <div className="nft-slider__inner">
          <h2 className="nft-slider__title">Weekly - Top NFT</h2>
          <div className="nft-slider__error">
            <p>{error}</p>
            <button onClick={() => dispatch(fetchNfts())}>Refresh</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="nft-slider">
      <div className="nft-slider__inner">
        <h2 className="nft-slider__title">Weekly - Top NFT</h2>

        <div className="nft-slider__viewport" ref={viewportRef}>
          <motion.div
            className="nft-slider__track"
            style={{ x, gap: `${cardGap}px` }}
            drag="x"
            dragConstraints={{ left: -Infinity, right: Infinity }}
            dragElastic={DRAG_ELASTIC}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            {extendedItems.map((nft, index) => {
              const isActive = index === activeExtendedIndex;

              return (
                <div
                  className={`nft-slider__slide${isMobile && !isActive ? ' nft-slider__slide--blurred' : ''}`}
                  key={`${nft.id}-${index}`}
                  style={{ width: `${slideWidth}px`, flexShrink: 0 }}
                >
                  <NftCard nft={nft} />
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="nft-slider__navigator">
          <div className="nft-slider__nav-inner">
            <button className="nft-slider__arrow" onClick={handlePrev} aria-label="Previous">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5M5 12L12 5M5 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="nft-slider__nav-divider" />
            <button className="nft-slider__arrow" onClick={handleNext} aria-label="Next">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NftSlider;
