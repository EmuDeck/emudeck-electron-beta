import React from 'react';
import PropTypes from 'prop-types';

import Main from 'components/organisms/Main/Main';
import GameLists from 'components/molecules/GameLists/GameLists';
import Game from 'components/molecules/Game/Game';

function Ports({ games = [], onClick = () => {} }) {
  return (
    <Main>
      <GameLists>
        {games.map((game) => (
          <Game
            key={game.id}
            css="game--port"
            title={game.name}
            img={(game.artwork.grid || [])[0]}
            onClick={() => onClick(game)}
          />
        ))}
      </GameLists>
    </Main>
  );
}

Ports.propTypes = {
  games: PropTypes.array,
  onClick: PropTypes.func,
};

export default Ports;
