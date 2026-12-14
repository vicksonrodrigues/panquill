import { getIdTag } from '@/lib/dataCache'
import { updateTag } from 'next/cache'

export const getRecipeTag = (id: string) => getIdTag('recipe', id)
export const revalidateRecipe = (id: string) => updateTag(getRecipeTag(id))
