import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import React, { useEffect, useState, useContext, useRef } from 'react';
import { GlobalContext } from 'context/globalContext';
import Wrapper from 'components/molecules/Wrapper/Wrapper';

import Header from 'components/organisms/Header/Header';
import Footer from 'components/organisms/Footer/Footer';
import Card from 'components/molecules/Card/Card';
import ChangeLog from 'components/organisms/Wrappers/ChangeLog';

const changelogImages = require.context(
  'assets/changelog',
  false,
  /\.(png|svg|jpe?g|gif)$/i,
);

function ChangeLogPage() {
  const { t, i18n } = useTranslation();
  const fromUpdate = !!(useLocation().state || {}).fromUpdate;
  const { state } = useContext(GlobalContext);
  const [statePage, setStatePage] = useState({
    disabledNext: false,
    disabledBack: false,
    current: 0,
    log: [],
    dom: undefined,
  });
  const { disabledNext, disabledBack, current, log, dom } = statePage;
  const { system, branch } = state;

  const activeItem = (id) => {
    setStatePage({ ...statePage, current: id });
  };

  // Hide changelog after seen
  useEffect(() => {
    localStorage.setItem('show_changelog', false);
    let systemName;
    switch (system) {
      case 'darwin':
        systemName = 'darwin';
        break;
      case 'win32':
        systemName = 'win32';
        break;
      case 'SteamOS':
        systemName = 'SteamOS';
        break;
      default:
        systemName = 'linux';
        break;
    }

    const changeLogData = require(`data/changelog-${systemName}.json`);
    setStatePage({
      ...statePage,
      log: changeLogData,
    });
  }, []);

  return (
    <Wrapper>
      <Header title={t('ChangeLogPage.title')} />
      <ChangeLog disabledNext={disabledNext} disabledBack={disabledBack}>
        <div className="container--grid">
          <div data-col-sm="4">
            <div
              className="changelog-scroll"
              style={{
                height: '62vh',
                overflow: 'auto',
                overflowX: 'hidden',
                paddingRight: '20px',
              }}
            >
              <ul>
                {log.map((item, i) => {
                  return (
                    <li tabIndex="0" key={i}>
                      <Card
                        css={current === i && 'is-selected'}
                        onClick={() => activeItem(i)}
                      >
                        <span className="h5">{item.title}</span>
                      </Card>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div data-col-sm="8">
            {log.map((item, i) => {
              return (
                <div
                  className="cards cards--big cards--log"
                  tabIndex="0"
                  key={i}
                >
                  {current === i && (
                    <Card
                      onClick={() => activeItem(i)}
                      css={current === i && 'is-selected'}
                    >
                      {changelogImages.keys().includes(`./${item.image}`) && (
                        <div
                          style={{
                            maxHeight: 280,
                            overflow: 'hidden',
                            marginBottom: 10,
                            borderRadius: 10,
                          }}
                        >
                          <img src={changelogImages(`./${item.image}`)} alt={item.title} />
                        </div>
                      )}
                      <p
                        dangerouslySetInnerHTML={{ __html: item.description }}
                      />
                    </Card>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </ChangeLog>
      <Footer
        next={false}
        back={fromUpdate ? 'welcome' : ''}
        backText={t('general.back')}
        disabledNext={disabledNext}
        disabledBack={disabledBack}
      />
    </Wrapper>
  );
}

export default ChangeLogPage;
