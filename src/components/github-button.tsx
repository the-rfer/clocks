import { Github, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

export function GitHubButton() {
    return (
        <Button
            variant={'outline'}
            className='group w-[36px] hover:w-[150px] overflow-hidden transition-[width] duration-200'
            asChild
        >
            <Link href={'https://github.com/the-rfer/clocks'} target='_blank'>
                <Github className='ml-[90px] group-hover:ml-0 transition-all' />

                <span className='opacity-0 group-hover:opacity-100 ml-1 transition-opacity'>
                    Visit repo <ArrowUpRight className='inline size-4' />
                </span>
            </Link>
        </Button>
    );
}
