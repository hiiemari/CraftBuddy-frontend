import { useState } from 'react';
import {
  ActionIcon,
  Grid,
  Paper,
  Box,
  Text,
  Center,
  useMantineTheme,
  Switch,
  Group,
} from '@mantine/core';
import ItemListPanel from '../components/ItemListPanel';
import AmountNeededForItem from '../components/AmountNeededForItem';
import type { ToolProps } from '../interfaces/tools.interface';
import type { GameItem } from '../interfaces/items.interface';

export default function ToolIngredientsFor({ game }: ToolProps) {
  const [selectedIngredient, setSelectedIngredient] = useState<GameItem | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<GameItem | null>(null);
  const [toggleRecursive, setToggleRecursive] = useState(false);
  const theme = useMantineTheme();

  const headerBorder = `1px solid ${theme.colors.gray[3]}`;


  return (
    <Box h="calc(100vh - 60px)" p="md">
      <Grid h="100%" gutter="md" align="stretch" justify="center">

        {/* Ingredients Panel - left */}
        <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
          <Paper shadow="sm" h={600} style={{ display: 'flex', flexDirection: 'column' }}>
            <Box
              p="md"
              style={{
                borderBottom: headerBorder,
                background: theme.colors[theme.primaryColor][6],
                color: theme.white,
              }}
            >
              <Text fw={600}>Ingredient</Text>
            </Box>
            
            <Box p="md" style={{ flex: 1, overflow: 'auto' }}>
              <ItemListPanel
                game={game}
                onSelect={setSelectedIngredient}
              />
            </Box>
          </Paper>
        </Grid.Col>

        {/* Products Panel - center */}
        <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
          <Paper shadow="sm" h={600} style={{ display: 'flex', flexDirection: 'column' }}>
            <Box
              p="md"
              style={{
                borderBottom: headerBorder,
                background: theme.colors[theme.primaryColor][6],
                color: theme.white,
              }}
            >
              <Text fw={600}>Product</Text>
            </Box>
            <Box p="md" style={{ flex: 1, overflow: 'auto' }}>
              <ItemListPanel
                game={game}
                onSelect={setSelectedProduct}
              />
            </Box>
          </Paper>
        </Grid.Col>

        {/* Results panel and Toggle Recursive - right*/}
        <Grid.Col span={{ base: 12, sm: 6, lg: 6 }}>

          {/* Results Panel */}
          <Paper shadow="sm" h={600} style={{ display: 'flex', flexDirection: 'column' }}>
            <Box
              p="md"
              style={{
                borderBottom: headerBorder,
                background: selectedProduct && selectedIngredient ? theme.colors.teal[6] : theme.colors.gray[1],
                color: selectedProduct && selectedIngredient ? theme.white : theme.black,
              }}
            >
              <Text fw={600}>
                {selectedProduct && selectedIngredient
                  ? `Amount of ${selectedIngredient.name} to Craft ${selectedProduct.name}`
                  : 'Amount of Selected Ingredient to Craft Selected Product'}
              </Text>
            </Box>
            <Box p="md" style={{ flex: 1, overflow: 'auto' }}>
              {selectedProduct && selectedIngredient ? (
                <AmountNeededForItem
                  game={game}
                  product={selectedProduct}
                  ingredient={selectedIngredient}
                  recursive={toggleRecursive}
                />
              ) : (
                <Center>
                  <Box ta="center" c="dimmed">
                    <Text size="xl" fw={500} mb="xs">
                      No Items Selected
                    </Text>
                    <Text>
                      Select an ingredient and product from the list
                    </Text>
                  </Box>
                </Center>
              )}

              {/* Toggle Recursive */}
              <Switch
                mt="md"
                checked={toggleRecursive}
                onChange={(event) => setToggleRecursive(event.currentTarget.checked)}
                withThumbIndicator={false}
                labelPosition="left"
                label="Recursive"
                description="If `recursive` is set, then intermediate recipes inbetween 
                  `ingredient` and `product` will also be considered."
                size="md"
                radius="xs"
              />
              
              {/* Swap Button */}
              <Group justify="apart" align="flex-end">
                <div>
                  <Text mt="lg">Swap</Text>
                  <Text size="sm" c="dimmed">Swap items between ingredient and product.</Text>
                </div>

                <ActionIcon
                  size="xl"
                  onClick={() => {
                    setSelectedIngredient(selectedProduct);
                    setSelectedProduct(selectedIngredient);
                  }}
                  disabled={!selectedIngredient && !selectedProduct}
                >
                  <Text size="xl" fw={700}>⇄</Text>
                </ActionIcon>
              </Group>
            </Box>
          </Paper>
        </Grid.Col>
      </Grid>
    </Box>
  );
}