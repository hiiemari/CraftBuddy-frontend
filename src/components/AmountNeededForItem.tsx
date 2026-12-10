import { Paper, Text } from '@mantine/core';
import type { GameEntry } from '../interfaces/games.interface';
import type { GameItem } from '../interfaces/items.interface';
import type { AmountNeeded } from '../interfaces/amount_needed.interface.ts';
import { WithUseApi } from './dataviews/WithUseApi';
import LoadingSpinner from './dataviews/LoadingSpinner';

export interface AmountNeededForItemProps {
  game: GameEntry;
  product: GameItem;
  ingredient: GameItem;
  recursive: boolean;
}

export default function AmountNeededForItem({
  game,
  product,
  ingredient,
  recursive,
}: AmountNeededForItemProps) {
  const {
    data,
    loading,
    error,
  } = WithUseApi<AmountNeeded>(
    {
      url: `/api/games/${game.id}/items/${product.id}/amountNeededFor?ingredient=${ingredient.id}&recursive=${recursive}`,
      method: 'GET',
    },
    [game.id, product.id, ingredient.id, recursive],
  );

  /* ------------------------------------------------- states */
  if(loading) return <LoadingSpinner />;
  if(error) return <Text c="red.6">Error: {error.message}</Text>;
  if(!data) return <Text>Server error</Text>;

  /* ------------------------------------------------- render */
  return (
    <Paper p="sm" withBorder shadow="xs">
      <Text>
        {data["amount_needed"] ?? 0}x {data.ingredient}
      </Text>
    </Paper>
  );
}