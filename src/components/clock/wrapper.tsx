'use client';

import { useState, useEffect } from 'react';

import { Display } from './display';
import { Clock } from './clock';
import { digits } from './digits';

export default function ClockWrapper() {
    const [time, setTime] = useState('000000');

    useEffect(() => {
        const interval = setInterval(() => {
            const currentTime = new Date()
                .toLocaleTimeString('pt', {
                    hour12: false,
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                })
                .replace(/:/g, '');

            setTime(currentTime);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className='flex xl:flex-row flex-col space-y-4 xl:space-y-0'>
            {/* Hours */}
            <div className='flex gap-2 mx-6'>
                <Display>
                    {Array.from({ length: 24 }).map((_, i) => (
                        <Clock
                            key={i}
                            time={digits[time[0] as keyof typeof digits][i]}
                            name='hours'
                        />
                    ))}
                </Display>
                <Display>
                    {Array.from({ length: 24 }).map((_, i) => (
                        <Clock
                            key={i}
                            time={digits[time[1] as keyof typeof digits][i]}
                            name='hour'
                        />
                    ))}
                </Display>
            </div>

            {/* Minutes */}
            <div className='flex gap-2 mx-6'>
                <Display>
                    {Array.from({ length: 24 }).map((_, i) => (
                        <Clock
                            key={i}
                            time={digits[time[2] as keyof typeof digits][i]}
                            name='minutes'
                        />
                    ))}
                </Display>
                <Display>
                    {Array.from({ length: 24 }).map((_, i) => (
                        <Clock
                            key={i}
                            time={digits[time[3] as keyof typeof digits][i]}
                            name='minute'
                        />
                    ))}
                </Display>
            </div>

            {/* Seconds */}
            <div className='flex gap-2 mx-6'>
                <Display>
                    {Array.from({ length: 24 }).map((_, i) => (
                        <Clock
                            key={i}
                            time={digits[time[4] as keyof typeof digits][i]}
                            name='seconds'
                        />
                    ))}
                </Display>
                <Display>
                    {Array.from({ length: 24 }).map((_, i) => (
                        <Clock
                            key={i}
                            time={digits[time[5] as keyof typeof digits][i]}
                            name='second'
                        />
                    ))}
                </Display>
            </div>
        </div>
    );
}
