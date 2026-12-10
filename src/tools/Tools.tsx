import type { Tool } from "../interfaces/tools.interface";
import ToolBrowseItem from "./ToolBrowseItems";
import ToolIngredientsFor from "./ToolIngredientsFor";
import ToolCraftingGrid from "./ToolCraftingGrid";
import ToolCraftingPlan from "./ToolCraftingPlan";
import ToolAmountNeededFor from "./ToolAmountNeededFor"

export const tools: Tool[] = [
  {
    id: 'items',
    name: 'Items',
    description: 'Browse items and recipes',
    long_desc: 'Browse items and find recipes to craft a certain item.',
    renderToolContent: ToolBrowseItem
  },
  {
    id: 'ingredients',
    name: 'Ingredient Calculator',
    description: 'Calculate required ingredients',
    long_desc: 'Calculate the ingredients required to craft an item.',
    renderToolContent: ToolIngredientsFor
  },
  {
    id: 'Crafting grid',
    name: 'Crafting Grid display',
    description: 'Browse items and crafting grid recipes',
    long_desc: 'Display the crafting grid recipe for a chosen item',
    renderToolContent: ToolCraftingGrid
  },
  {
    id: 'crafting_plan',
    name: 'Crafting Plan',
    description: 'Calculate a crafting plan',
    long_desc: 'Calculate the ingredients required to craft an item, including leftovers.',
    renderToolContent: ToolCraftingPlan
  },
  {
    id: 'amount',
    name: 'Amount Needed For',
    description: 'Calculate the required amount of an item',
    long_desc: 'Calculate the amount of a given item needed to craft one of a certain item.',
    renderToolContent: ToolAmountNeededFor
  }
];