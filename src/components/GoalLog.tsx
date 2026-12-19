import { useEffect, useRef, type ComponentRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, mixColor, mono } from '../constants/palette';
import { useGoals } from '../context/GoalContext';
import { dateKey, sectionOf } from '../utils/goals';
const days=['M','T','W','T','F','S','S'];

export default function GoalLog({id,selected,onSelect}:{id:string;selected:Date;onSelect:(date:Date)=>void}){
  const goals=useGoals(),scroll=useRef<ComponentRef<typeof ScrollView>>(null);
  const today=new Date(),todayKey=dateKey(today);
  const start=new Date(today.getFullYear(),today.getMonth(),today.getDate());
  start.setDate(start.getDate()-(start.getDay()+6)%7-51*7);
  const accent=goals.sectionColor(sectionOf(id));
  useEffect(()=>{scroll.current?.scrollToEnd({animated:false});},[id]);
  return <View style={s.wrapper}>
    <Text style={s.label}>ACTIVITY HISTORY · 52 WEEKS</Text>
    <View style={{flexDirection:'row',gap:6}}>
      <View style={{gap:3,paddingTop:17}}>{days.map((day,i)=><Text key={i} style={[s.label,{height:15,lineHeight:15}]}>{day}</Text>)}</View>
      <ScrollView horizontal ref={scroll} showsHorizontalScrollIndicator onContentSizeChange={()=>scroll.current?.scrollToEnd({animated:false})}>
        <View style={{flexDirection:'row',gap:3}}>
          {Array.from({length:52},(_,week)=>{
            const first=new Date(start);first.setDate(first.getDate()+week*7);
            return <View key={week} style={{gap:3}}>
              <Text style={[s.label,{height:14,fontSize:8}]}>{first.getDate()<=7?first.toLocaleDateString('en',{month:'short'}):' '}</Text>
              {days.map((_,day)=>{
                const date=new Date(first);date.setDate(date.getDate()+day);
                const key=dateKey(date),future=key>todayKey,logged=goals.counters[id]?.[key]??0,chosen=key===dateKey(selected);
                const ratio=logged?Math.max(.22,goals.progress(id,date)):0;
                return <Pressable key={key} disabled={future} onPress={()=>onSelect(date)} accessibilityLabel={`${key}: ${logged} activities`} accessibilityState={{selected:chosen,disabled:future}}
                  style={{width:15,height:15,borderWidth:chosen?2:.5,borderColor:chosen?colors.ink:colors.line,backgroundColor:future?colors.paper:mixColor(colors.white,accent,ratio),opacity:future?.28:1}}/>;
              })}
            </View>;
          })}
        </View>
      </ScrollView>
    </View>
    <View style={s.legend}><Text style={s.label}>SELECT A DAY TO EDIT ITS LOG</Text><View style={{flexDirection:'row',alignItems:'center',gap:3}}><Text style={s.label}>LESS</Text>{[0,.25,.5,.75,1].map(p=><View key={p} style={{width:10,height:10,backgroundColor:mixColor(colors.white,accent,p),borderWidth:.5,borderColor:colors.line}}/>)}<Text style={s.label}>MORE</Text></View></View>
  </View>;
}
const s=StyleSheet.create({wrapper:{width:'100%',gap:14,paddingVertical:18,borderTopWidth:1,borderBottomWidth:1,borderColor:colors.line},label:{fontFamily:mono,fontSize:10,color:colors.muted},legend:{flexDirection:'row',justifyContent:'space-between',flexWrap:'wrap',gap:8}});
