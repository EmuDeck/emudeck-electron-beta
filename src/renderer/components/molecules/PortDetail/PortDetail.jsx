import { useTranslation } from 'react-i18next';
import React from 'react';
import PropTypes from 'prop-types';
import { BtnSimple } from 'getbasecore/Atoms';

import 'components/molecules/GameDetail/game-detail.scss';
import './port-detail.scss';

function PortDetail({
  game,
  status = 'available',
  busy = '',
  error = '',
  onInstall = () => {},
  onUninstall = () => {},
  onLaunch = () => {},
  onClose = () => {},
}) {
  const { t } = useTranslation();
  const artwork = game.artwork || {};
  const hero = (artwork.hero || [])[0];
  const logo = (artwork.logo || [])[0];
  const busyText = {
    installing: t('PortsPage.installing'),
    uninstalling: t('PortsPage.uninstalling'),
  }[busy];
  const errorText = error && t(`PortsPage.${error}Error`);

  return (
    <div className="game-detail">
      <button
        type="button"
        className="game-detail__close"
        aria-label={t('general.close')}
        onClick={onClose}
      >
        ✕
      </button>

      {hero && (
        <div className="game-detail__gallery">
          <img src={hero} alt={game.name} />
        </div>
      )}

      <div className="game-detail__content">
        {logo ? (
          <img className="port-detail__logo" src={logo} alt={game.name} />
        ) : (
          <span className="h2">{game.name}</span>
        )}
        <div className="game-detail__meta">
          <span className="game-detail__platform">{game.platform}</span>
          {game.developer_name && (
            <small>{t('StorePage.by', { name: game.developer_name })}</small>
          )}
        </div>
        {game.tags && game.tags.length > 0 && (
          <div className="game-detail__tags">
            {game.tags.map((tag) => (
              <span key={tag} className="game-detail__tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="game-detail__action">
          {status === 'installed' && (
            <>
              <BtnSimple
                css="btn-simple--1"
                type="button"
                aria={t('PortsPage.play')}
                disabled={!!busy}
                onClick={onLaunch}
              >
                {t('PortsPage.play')}
              </BtnSimple>
              <BtnSimple
                css="btn-simple--3"
                type="button"
                aria={t('general.uninstall')}
                disabled={!!busy}
                onClick={onUninstall}
              >
                {busy === 'uninstalling' ? busyText : t('general.uninstall')}
              </BtnSimple>
            </>
          )}
          {status === 'available' && (
            <BtnSimple
              css="btn-simple--1"
              type="button"
              aria={t('general.install')}
              disabled={!!busy}
              onClick={onInstall}
            >
              {busy === 'installing' ? busyText : t('general.install')}
            </BtnSimple>
          )}
          {status === 'unavailable' && (
            <small className="game-detail__status">
              {t('PortsPage.unavailable')}
            </small>
          )}
          {errorText && (
            <small className="game-detail__status">{errorText}</small>
          )}
        </div>

        <p>{game.description}</p>
      </div>
    </div>
  );
}

PortDetail.propTypes = {
  game: PropTypes.object.isRequired,
  status: PropTypes.string,
  busy: PropTypes.string,
  error: PropTypes.string,
  onInstall: PropTypes.func,
  onUninstall: PropTypes.func,
  onLaunch: PropTypes.func,
  onClose: PropTypes.func,
};

export default PortDetail;
