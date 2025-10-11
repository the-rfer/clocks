import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

type clockVariantType = 0 | 1 | 2 | 3 | 4;

const clockVariants = cva(
    'top-1/2 left-1/2 absolute bg-primary rounded-lg w-1/2 h-1 origin-left transition-transform -translate-y-1/2 duration-250',
    {
        variants: {
            angle: {
                0: 'rotate-135',
                1: 'rotate-0',
                2: 'rotate-90',
                3: 'rotate-180',
                4: 'rotate-270',
            },
        },
        defaultVariants: {
            angle: 0,
        },
    }
);

export function Clock({ time = [0, 0], name = 'hour' }) {
    return (
        <div className='relative bg-secondary/30 shadow border-2 border-muted-foreground/20 rounded-full w-8 sm:w-10 xl:w-12 h-8 sm:h-10 xl:h-12'>
            {time.map((angle, index) => (
                <Hands
                    key={`${name}-hand-${index}`}
                    angle={angle as clockVariantType}
                />
            ))}
        </div>
    );
}

function Hands({ angle }: { angle: clockVariantType }) {
    return <div className={cn(clockVariants({ angle: angle }))} />;
}
