import { memo, useState, useEffect } from 'react';
import { getTimeRemaining, padZero } from '../../utils/helpers';
import './NftCard.scss';

const preventDrag = (e) => e.preventDefault();

function NftCard({ nft }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(nft.endDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(nft.endDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [nft.endDate]);

  return (
    <div className="nft-card">
      <div className="nft-card__image-wrapper">
        <img
          className="nft-card__image"
          src={nft.image}
          alt={nft.name}
          loading="lazy"
          draggable={false}
          onDragStart={preventDrag}
        />
        <div className="nft-card__timer">
          {padZero(timeLeft.hours)}h {padZero(timeLeft.minutes)}m {padZero(timeLeft.seconds)}s
        </div>
      </div>
      <div className="nft-card__content">
        <h3 className="nft-card__name">{nft.name}</h3>
        <div className="nft-card__footer">
          <div className="nft-card__bid">
            <span className="nft-card__bid-label">Current bid</span>
            <div className="nft-card__bid-value">
              <svg className="nft-card__eth-icon" width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 1.6L5.27 11L11 14.85L16.73 11L11 1.6ZM5.27 12.2L11 20.4L16.73 12.2L11 16.05L5.27 12.2Z" fill="#141416"/>
              </svg>
              <span>{nft.currentBid}</span>
            </div>
          </div>
          <button className="nft-card__btn">PLACE BID</button>
        </div>
      </div>
    </div>
  );
}

export default memo(NftCard);
