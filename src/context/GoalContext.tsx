import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';

type GoalContextType = {
    counters: Record<string, Record<string, number>>;
    incrementCounter: (id: string) => void;
    targets: Record<string, number>;
    updateTarget: (id: string, target: number) => void;
};

const GoalContext = createContext<GoalContextType>({
    counters: {},
    incrementCounter: () => {},
    targets: {},
    updateTarget: () => {},
});

export function GoalProvider({ children }: { children: ReactNode }) {

    const [counters, setCounters] = useState<
        Record<string, Record<string, number>>
    >({});

    const [targets, setTargets] = useState<
        Record<string, number>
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

    return (
        <GoalContext.Provider value={{
            counters,
            incrementCounter,
            targets,
            updateTarget
        }}>
            {children}
        </GoalContext.Provider>
    );
}

export function useGoals() {
    return useContext(GoalContext);
}