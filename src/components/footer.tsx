import Link from 'next/link';

export default function Footer() {
    return (
        <footer className='flex justify-arround gap-2 mx-auto mt-auto pb-2 font-mono text-sm'>
            <p>
                Made by{' '}
                <Link href='https://github.com/the-rfer' target='_blank'>
                    Rúben Fernandes
                </Link>{' '}
                - Inspired in{' '}
                <Link
                    href='https://www.reddit.com/r/webdev/comments/1nrx5n9/clock_made_of_clocks/'
                    target='_blank'
                >
                    u/EntropyReversed
                </Link>
            </p>
        </footer>
    );
}
