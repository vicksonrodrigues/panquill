import React from 'react'
import Quillo from '@/assets/icons/quillo.svg'
import { Typography } from '@/components/shared/typography'
import {
    Item,
    ItemContent,
    ItemDescription,
    ItemGroup,
    ItemHeader,
    ItemTitle,
} from '@/components/ui/item'
import {
    ChefHat,
    Lightbulb,
    MoveUpRight,
    Refrigerator,
    Search,
} from 'lucide-react'

export const aiCapabilities = [
    {
        title: 'Find Recipes',
        description: "Find recipes you'll love.",
        icon: Search,
    },
    {
        title: 'Adapt a Recipe',
        description: 'Cook with what you have.',
        icon: ChefHat,
    },
    {
        title: 'Use My Ingredients',
        description: 'Cook with what you have.',
        icon: Refrigerator,
    },
    {
        title: 'Cooking Guidance',
        description: 'Get tips and cooking help.',
        icon: Lightbulb,
    },
]

const suggestedPrompts = [
    {
        title: 'What can I make with paneer and tomatoes?',
    },

    {
        title: 'Make this recipe healthier.',
    },
]

export default function WelcomeState() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-2">
                <div className="bg-primary/20 mt-5 flex rounded-lg p-1.5">
                    <Quillo className="text-foreground size-10" />
                </div>
                <Typography variant="lead">
                    What are we cooking today ?
                </Typography>
                <Typography variant={'caption'} className="text-center">
                    I can help you discover recipes, adapt ingredients, and
                    explore new dishes.
                </Typography>
            </div>

            <ItemGroup className="grid grid-cols-2 gap-2">
                {aiCapabilities.map((capable) => {
                    const Icon = capable.icon
                    return (
                        <Item
                            key={capable.title}
                            variant={'outline'}
                            className="bg-primary/5"
                        >
                            <ItemContent className="flex flex-col items-center gap-2">
                                <ItemHeader>
                                    <Icon size={20} className="text-primary" />
                                </ItemHeader>
                                <ItemTitle>{capable.title}</ItemTitle>
                                <ItemDescription>
                                    {capable.description}
                                </ItemDescription>
                            </ItemContent>
                        </Item>
                    )
                })}
            </ItemGroup>
            {/* <div className="flex flex-col gap-4 pt-4">
                <div className="flex justify-between">
                    <Typography variant={'caption'} className="uppercase">
                        Suggested Prompts
                    </Typography>
                    <Typography variant={'link'} className="text-xs">
                        Explore
                    </Typography>
                </div>
                <ItemGroup>
                    {suggestedPrompts.map((prompt) => (
                        <Item key={prompt.title} variant={'outline'}>
                            <ItemContent className="flex flex-row justify-between p-1">
                                <ItemTitle>
                                    <Typography variant={'muted'}>
                                        {prompt.title}
                                    </Typography>
                                </ItemTitle>
                                <MoveUpRight
                                    size={12}
                                    className="text-primary"
                                />
                            </ItemContent>
                        </Item>
                    ))}
                </ItemGroup>
            </div> */}
        </div>
    )
}
