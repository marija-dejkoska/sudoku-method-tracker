import { createContext, useContext, useState, type ReactNode } from 'react';
import { colors, sectionColors } from '../constants/palette';
import { dateKey, periodCount, sectionIds, fallbackName, type Frequency, type History } from '../utils/goals';
export type { Frequency } from '../utils/goals';

type GoalSettings = { name: string; target: number; frequency: Frequency };
type GoalContextType = {
  counters: Record<string, History>;
  names: Record<string,string>;
  targets: Record<string, number>;
  frequencies: Record<string, Frequency>;
  sectionColor: (section:number)=>string;
  incrementCounter: (id:string, date?:string)=>void;
  decrementCounter: (id:string, date?:string)=>void;
  updateTarget: (id:string, target:number)=>void;
  updateFrequency: (id:string, frequency:Frequency)=>void;
  updateSectionColor: (section:number, color:string)=>void;
  updateGoal: (id:string, settings:GoalSettings)=>void;
  nameOf: (id:string)=>string;
  count: (id:string, date?:Date)=>number;
  progress: (id:string, date?:Date)=>number;
  sectionProgress: (section:number)=>number;
};
const GoalContext = createContext<GoalContextType | null>(null);

export function GoalProvider({children}:{children:ReactNode}) {
  const [counters,setCounters] = useState<Record<string,History>>({});
  const [names,setNames] = useState<Record<string,string>>({});
  const [targets,setTargets] = useState<Record<string,number>>({});
  const [frequencies,setFrequencies] = useState<Record<string,Frequency>>({});
  const [customColors,setCustomColors] = useState<Record<number,string>>({});
  function changeCounter(id:string, delta:number, date=dateKey()) {
    setCounters(prev => {
      const history = {...prev[id]};
      const next = Math.max(0,(history[date]??0)+delta);
      if(next === 0) delete history[date]; else history[date]=next;
      return {...prev,[id]:history};
    });
  }
  function updateTarget(id:string,target:number) {
    if(Number.isFinite(target)) setTargets(prev=>({...prev,[id]:Math.max(1,Math.min(9999,Math.floor(target)))}));
  }
  function updateFrequency(id:string,frequency:Frequency) {setFrequencies(prev=>({...prev,[id]:frequency}));}
  function updateGoal(id:string,settings:GoalSettings) {
    setNames(prev=>({...prev,[id]:settings.name.trim()}));
    updateTarget(id,settings.target);
    updateFrequency(id,settings.frequency);
  }
  function count(id:string,date=new Date()) {return periodCount(counters[id]??{},frequencies[id]??'daily',date);}
  function progress(id:string,date=new Date()) {return Math.min(1,count(id,date)/(targets[id]??1));}
  function sectionProgress(section:number) {
    const ids=sectionIds(section);
    return ids.reduce((sum,id)=>sum+progress(id),0)/ids.length;
  }
  return <GoalContext.Provider value={{
    counters,names,targets,frequencies,
    sectionColor: section=>customColors[section]??sectionColors[section%sectionColors.length]??colors.harbor,
    incrementCounter:(id,date)=>changeCounter(id,1,date),
    decrementCounter:(id,date)=>changeCounter(id,-1,date),
    updateTarget,updateFrequency,updateGoal,
    updateSectionColor:(section,color)=>setCustomColors(prev=>({...prev,[section]:color})),
    nameOf:id=>names[id]||fallbackName(id),count,progress,sectionProgress,
  }}>{children}</GoalContext.Provider>;
}
export function useGoals() {
  const context=useContext(GoalContext);
  if(!context) throw new Error('GoalProvider is missing');
  return context;
}
