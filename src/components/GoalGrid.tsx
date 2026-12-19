import { View } from 'react-native';
import { sectionOf } from '../utils/goals';
import { colors } from '../constants/palette';
import GoalCell from './GoalCell';
export default function GoalGrid({size,selected,onSelect,onEdit}:{size:number;selected:string|null;onSelect:(id:string)=>void;onEdit:(id:string)=>void}){
  const cellSize=Math.floor(size/9);
  return <View style={{alignSelf:'center',padding:1,borderWidth:1,borderColor:colors.ink}}>
    {Array.from({length:9},(_,row)=><View key={row} style={{flexDirection:'row'}}>{Array.from({length:9},(_,col)=>{
      const id=`${row}-${col}`;
      return <GoalCell key={col} row={row} col={col} size={cellSize} selected={selected===id} sectionSelected={selected!==null&&sectionOf(selected)===sectionOf(id)} onPress={onSelect} onEdit={onEdit}/>;
    })}</View>)}
  </View>;
}
