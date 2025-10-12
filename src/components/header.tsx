import { GitHubButton } from '@/components/github-button';
import { ModeToggle } from '@/components/mode-toggle';

export default function Header() {
    return (
        <header className='flex justify-around gap-2 mx-auto pt-2 text-sm'>
            <ModeToggle />
            <GitHubButton />
        </header>
    );
}
