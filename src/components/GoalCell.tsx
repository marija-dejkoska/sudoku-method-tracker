import { Pressable, View } from 'react-native';
import { colors, mixColor } from '../constants/palette';
import { useGoals } from '../context/GoalContext';
import { isCenter, sectionOf } from '../utils/goals';
type Props={row:number;col:number;size:number;selected:boolean;sectionSelected:boolean;onPress:(id:string)=>void;onEdit:(id:string)=>void};
export default function GoalCell({row,col,size,selected,sectionSelected,onPress,onEdit}:Props){
  const id=`${row}-${col}`,goals=useGoals(),section=sectionOf(id),center=isCenter(id);
  const color=goals.sectionColor(section),p=goals.progress(id),complete=goals.sectionProgress(section)>=1;
  const base=mixColor(colors.paper,color,section%2===0?.17:.06);
  const fill=complete?color:mixColor(base,color,center?Math.max(.62,p):p);
  return <Pressable accessibilityRole="button" accessibilityLabel={`${goals.nameOf(id)}, ${Math.round(p*100)} percent complete`} accessibilityState={{selected}}
    onPress={()=>onPress(id)} onLongPress={()=>onEdit(id)} delayLongPress={450}
    style={({pressed})=>({width:size,height:size,backgroundColor:pressed?mixColor(fill,colors.ink,.12):fill,
      borderColor:sectionSelected?color:colors.line,borderTopWidth:row%3===0?1:.5,borderLeftWidth:col%3===0?1:.5,borderRightWidth:col%3===2?1:.5,borderBottomWidth:row%3===2?1:.5,
      alignItems:'center',justifyContent:'center'})}>
    {selected&&<View pointerEvents="none" style={{position:'absolute',top:2,left:2,right:2,bottom:2,borderColor:colors.ink,borderWidth:2}}/>}
  </Pressable>;
}
