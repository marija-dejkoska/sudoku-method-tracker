import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GoalLog from '../../components/GoalLog';
import GoalEditor from '../../components/GoalEditor';
import { colors, mixColor, mono } from '../../constants/palette';
import { useGoals } from '../../context/GoalContext';
import { dateKey, frequencyLabel, isCenter, isValidId, sectionIds, sectionOf } from '../../utils/goals';

export default function GoalPage(){
  const params=useLocalSearchParams<{id:string}>();
  const router=useRouter();
  if(!isValidId(params.id))return <SafeAreaView style={s.safe}><Pressable onPress={()=>router.replace('/')} style={{padding:24}}><Text style={s.heading}>Goal not found.</Text><Text>← Back to goals</Text></Pressable></SafeAreaView>;
  return <GoalDetail key={params.id} id={params.id}/>;
}
function GoalDetail({id}:{id:string}){
  const router=useRouter(),goals=useGoals();
  const [selectedDate,setSelectedDate]=useState(new Date());
  const [edit,setEdit]=useState(false);
  const key=dateKey(selectedDate),today=dateKey(),section=sectionOf(id),center=isCenter(id);
  const target=goals.targets[id]??1,frequency=goals.frequencies[id]??'daily',count=goals.count(id),progress=goals.progress(id),daily=goals.counters[id]?.[key]??0,accent=goals.sectionColor(section);
  const dateString=selectedDate.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
  function back(){if(router.canGoBack())router.back();else router.replace('/');}
  const centerId=sectionIds(section)[4];
  return <SafeAreaView style={s.safe} edges={['top','bottom']}>
    <ScrollView contentContainerStyle={s.scroll}>
      <View style={s.page}>
        <View style={s.top}><Pressable onPress={back}><Text style={s.mono}>← BACK TO GOALS</Text></Pressable><Pressable onPress={()=>setEdit(true)}><Text style={s.mono}>EDIT GOAL ↗</Text></Pressable></View>
        <Text style={s.subtitle}>{center?'CORE GOAL':goals.nameOf(centerId).toUpperCase()}</Text>
        <Text style={s.heading}>{goals.nameOf(id)}.</Text>
        <View style={s.progressRow}>
          <View><Text style={s.stat}>{Math.round(progress*100)}%</Text><Text style={s.mono}>THIS {frequencyLabel[frequency].toUpperCase()}</Text></View>
          <View style={{alignItems:'flex-end'}}><Text style={s.statSmall}>{count}/{target}</Text><Text style={s.mono}>ACTIVITIES LOGGED</Text></View>
        </View>
        <View style={{height:7,backgroundColor:colors.mist,marginBottom:24}}><View style={{height:7,width:`${progress*100}%`,backgroundColor:accent}}/></View>
        <View style={s.logBox}>
          <View style={s.logTop}><Text style={s.mono}>{dateString.toUpperCase()}</Text>{key!==today&&<Pressable onPress={()=>setSelectedDate(new Date())}><Text style={s.mono}>TODAY ↗</Text></Pressable>}</View>
          <View style={s.logRow}>
            <Pressable disabled={daily===0} onPress={()=>goals.decrementCounter(id,key)} style={[s.step,daily===0&&{opacity:.35}]} accessibilityLabel="Remove one log"><Text style={s.stepText}>−</Text></Pressable>
            <View style={{flex:1,alignItems:'center'}}><Text style={s.logNumber}>{daily}</Text><Text style={s.mono}>LOGGED ON THIS DAY</Text></View>
            <Pressable onPress={()=>goals.incrementCounter(id,key)} style={[s.step,{backgroundColor:colors.mahogany}]} accessibilityLabel="Log one activity"><Text style={[s.stepText,{color:colors.white}]}>+</Text></Pressable>
          </View>
        </View>
        <GoalLog id={id} selected={selectedDate} onSelect={setSelectedDate}/>
        {center&&<View style={{marginTop:30}}>
          <View style={s.sectionHead}><Text style={s.sectionTitle}>micro goals.</Text><Text style={s.mono}>{Math.round(goals.sectionProgress(section)*100)}% SECTION</Text></View>
          {sectionIds(section).filter(x=>x!==id).map(child=>{
            const p=goals.progress(child);
            return <Pressable key={child} onPress={()=>router.push({pathname:'/goal/[id]',params:{id:child}})} style={s.child}>
              <View style={{width:22,height:22,borderWidth:1,borderColor:accent,backgroundColor:mixColor(colors.paper,accent,p)}}/>
              <View style={{flex:1}}><Text style={s.childText}>{goals.nameOf(child)}</Text><Text style={s.mono}>{goals.count(child)}/{goals.targets[child]??1} PER {frequencyLabel[goals.frequencies[child]??'daily'].toUpperCase()}</Text></View>
              <Text style={s.childText}>{Math.round(p*100)}% ↗</Text>
            </Pressable>;
          })}
        </View>}
        {!center&&<Pressable style={s.returnLink} onPress={()=>router.push({pathname:'/goal/[id]',params:{id:centerId}})}><Text style={s.mono}>VIEW CORE GOAL · {goals.nameOf(centerId).toUpperCase()} ↗</Text></Pressable>}
      </View>
    </ScrollView>
    {edit&&<GoalEditor id={id} onClose={()=>setEdit(false)}/>}
  </SafeAreaView>;
}
const s=StyleSheet.create({
  safe:{flex:1,backgroundColor:colors.paper},scroll:{padding:24,alignItems:'center',paddingBottom:40},page:{width:'100%',maxWidth:720},
  top:{flexDirection:'row',justifyContent:'space-between',borderBottomWidth:1,borderColor:colors.ink,paddingBottom:15},mono:{fontFamily:mono,fontSize:11,color:colors.muted,letterSpacing:.2},
  subtitle:{fontFamily:mono,fontSize:12,color:colors.cognac,marginTop:26},heading:{fontSize:52,lineHeight:54,fontWeight:'900',letterSpacing:-3,color:colors.ink,marginTop:8,marginBottom:26},
  progressRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end',marginBottom:12},stat:{fontSize:64,lineHeight:64,fontWeight:'900',letterSpacing:-4,color:colors.mahogany},statSmall:{fontSize:38,fontWeight:'900',letterSpacing:-2,color:colors.ink},
  logBox:{borderWidth:1,borderColor:colors.line,padding:16,marginBottom:24,backgroundColor:colors.white},logTop:{flexDirection:'row',justifyContent:'space-between',gap:8},logRow:{flexDirection:'row',alignItems:'center',gap:12,paddingVertical:20},
  step:{height:52,width:52,borderWidth:1,borderColor:colors.mahogany,justifyContent:'center',alignItems:'center'},stepText:{fontSize:28,color:colors.mahogany},logNumber:{fontSize:46,fontWeight:'900',letterSpacing:-2,color:colors.ink},
  sectionHead:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8,marginBottom:15},sectionTitle:{fontSize:32,fontWeight:'900',letterSpacing:-1.5,color:colors.ink},
  child:{flexDirection:'row',alignItems:'center',gap:12,borderTopWidth:1,borderColor:colors.line,paddingVertical:15},childText:{fontSize:15,fontWeight:'600',color:colors.ink},returnLink:{paddingVertical:24}
});
