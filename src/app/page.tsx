import Clock from '@/components/clock/wrapper';
import { ModeToggle } from '@/components/mode-toggle';
import { GitHubButton } from '@/components/github-button';

export default function Home() {
    return (
        <>
            <header className='flex justify-arround gap-2 mx-auto mt-auto pt-2 text-sm'>
                <ModeToggle />
                <GitHubButton />
            </header>
            <main className='flex justify-items-center items-center mx-auto p-8 sm:p-20 font-sans grow'>
                <Clock />
            </main>
            <footer className='flex justify-arround gap-2 mx-auto mt-auto pb-2 font-mono text-sm'>
                <p>
                    Made by{' '}
                    <a href='https://github.com/the-rfer' target='_blank'>
                        Rúben Fernandes
                    </a>{' '}
                    - Inspired in{' '}
                    <a
                        href='https://www.reddit.com/r/webdev/comments/1nrx5n9/clock_made_of_clocks/'
                        target='_blank'
                    >
                        u/EntropyReversed
                    </a>
                </p>
            </footer>
        </>
    );
}
