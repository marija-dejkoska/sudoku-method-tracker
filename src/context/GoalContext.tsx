import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';

export type Frequency = 'daily' | 'weekly' | 'monthly' | 'yearly';

type GoalContextType = {
    counters: Record<string, Record<string, number>>;
    incrementCounter: (id: string) => void;

    targets: Record<string, number>;
    updateTarget: (id: string, target: number) => void;

    frequencies: Record<string, Frequency>;
    updateFrequency: (id: string, frequency: Frequency) => void;
};

const GoalContext = createContext<GoalContextType>({
    counters: {},
    incrementCounter: () => {},
    targets: {},
    updateTarget: () => {},
    frequencies: {},
    updateFrequency: () => {},
});

export function GoalProvider({ children }: { children: ReactNode }) {

    const [counters, setCounters] = useState<
        Record<string, Record<string, number>>
    >({});

    const [targets, setTargets] = useState<
        Record<string, number>
    >({});

    const [frequencies, setFrequencies] = useState<
        Record<string, Frequency>
    >({});

    function incrementCounter(id: string) {
        const today = new Date().toLocaleDateString('en-CA');

        setCounters(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                [today]: (prev[id]?.[today] ?? 0) + 1,
            },
        }));
    }

    function updateTarget(id: string, target: number) {
        setTargets(prev => ({
            ...prev,
            [id]: target,
        }));
    }

    function updateFrequency(id: string, frequency: Frequency) {
        setFrequencies(prev => ({
            ...prev,
            [id]: frequency,
        }));
    }

    return (
        <GoalContext.Provider value={{
            counters,
            incrementCounter,
            targets,
            updateTarget,
            frequencies,
            updateFrequency,
        }}>
            {children}
        </GoalContext.Provider>
    );
}

export function useGoals() {
    return useContext(GoalContext);
}