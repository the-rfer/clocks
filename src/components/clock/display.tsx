export function Display({ children }: { children: React.ReactNode }) {
    return <div className='gap-1 grid grid-cols-4 grid-rows-6'>{children}</div>;
}
