'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

export function ModeToggle() {
    const { setTheme } = useTheme();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant='outline' size='icon'>
                    <Sun className='w-[1.2rem] h-[1.2rem] rotate-0 dark:-rotate-90 scale-100 dark:scale-0 transition-all' />
                    <Moon className='absolute w-[1.2rem] h-[1.2rem] rotate-90 dark:rotate-0 scale-0 dark:scale-100 transition-all' />
                    <span className='sr-only'>Toggle theme</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
                <DropdownMenuLabel>
                    <Sun className='inline mr-2 size-4' />
                    Light Themes
                </DropdownMenuLabel>
                <DropdownMenuItem onClick={() => setTheme('claude')}>
                    Claude
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('graphite')}>
                    Graphite
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('light')}>
                    Bold Tech
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('test')}>
                    Dark Matter
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('neo-brutalism')}>
                    Neo Brutalism
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>
                    <Moon className='inline mr-2 size-4' />
                    Dark Themes
                </DropdownMenuLabel>
                <DropdownMenuItem onClick={() => setTheme('claude-dark')}>
                    Claude
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('graphite-dark')}>
                    Graphite
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('dark')}>
                    Bold Tech
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('test-dark')}>
                    Dark Matter
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={() => setTheme('neo-brutalism-dark')}
                >
                    Neo Brutalism
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
