import { Carrot, Heart, Utensils, WandSparkles } from 'lucide-react'
import { Suggestion } from '../types/ai-chat.types'

export const PRIMARY_SUGGESTIONS: Suggestion[] = [
    {
        label: 'Find a quick dinner',
        prompt: 'Find me a quick dinner',
        icon: Utensils,
    },
    {
        label: 'Modify this recipe',
        prompt: 'Modify this recipe: ',
        icon: WandSparkles,
    },

    {
        label: 'Make it vegetarian',
        prompt: 'Make this recipe vegetarian',
        icon: Carrot,
    },
]

export const MORE_SUGGESTIONS: Suggestion[] = [
    { label: 'Use up my leftovers', prompt: 'What can I make with: ' },
    { label: 'Scale for 6 people', prompt: 'Scale this recipe for 6 people' },
    {
        label: 'Save to favourites',
        prompt: 'Save this to my favourites',
    },
]
