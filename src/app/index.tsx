import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GoalGrid from '../components/GoalGrid';
import GoalEditor from '../components/GoalEditor';
import TextWave from '../components/ExactTextWaveExpo/TextWave';
import { colors, mono } from '../constants/palette';
import { useGoals } from '../context/GoalContext';
import { sectionOf, frequencyLabel } from '../utils/goals';

export default function HomeScreen(){
  const router=useRouter(),goals=useGoals(),{width}=useWindowDimensions();
  const [selected,setSelected]=useState<string|null>(null);
  const [editor,setEditor]=useState<string|null>(null);
  const desktop=width>=780;
  const size=Math.min(desktop?440:width-52,440);
  const sections=Array.from({length:9},(_,i)=>goals.sectionProgress(i));
  const complete=sections.filter(p=>p>=1).length;
  const percentage=Math.round(sections.reduce((a,b)=>a+b,0)/9*100);
  function open(id:string){router.push({pathname:'/goal/[id]',params:{id}});}
  function select(id:string){if(selected===id)open(id);else setSelected(id);}
  const accent=selected?goals.sectionColor(sectionOf(selected)):colors.harbor;
  const date=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  return <SafeAreaView style={s.safe} edges={['top','bottom']}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.scroll}>
      <View style={s.page}>
        <Pressable style={s.top} onPress={()=>setSelected(null)}><Text style={s.mono}>SUDOKU GOALS.</Text><Text style={s.mono}>{date}</Text></Pressable>
        <Pressable onPress={()=>setSelected(null)} style={{marginTop:28,marginBottom:22}}>
          <Text style={[s.heading,{fontSize:desktop?86:54,lineHeight:desktop?82:54},selected&&{color:colors.mahogany}]}>{selected?goals.nameOf(selected):'sudoku goals.'}</Text>
          <Text style={[s.mono,{marginTop:10}]}>{selected?'Target / '+frequencyLabel[goals.frequencies[selected]??'daily']:'Nine goals · 81 activities'}</Text>
        </Pressable>
        <View style={[s.main,desktop&&{flexDirection:'row',alignItems:'flex-start',gap:44}]}>
          <View style={{alignItems:'center',alignSelf:desktop?'flex-start':'center',width:size+4}}>
            <GoalGrid size={size} selected={selected} onSelect={select} onEdit={setEditor}/>
            <View style={s.legend}>
              <Text style={s.mono}>TAP TO PREVIEW · TAP AGAIN TO OPEN</Text>
              <Text style={s.mono}>HOLD TO EDIT</Text>
            </View>
            <View style={[s.quick,{borderTopColor:accent}]}>
              <View style={{flex:1,gap:4}}><Text style={s.mono}>QUICK LOG</Text><Text style={s.quickTitle}>{selected?goals.nameOf(selected):'Select a cell'}</Text>{selected&&<Text style={s.mono}>{goals.count(selected)} / {goals.targets[selected]??1} this {frequencyLabel[goals.frequencies[selected]??'daily']}</Text>}</View>
              {selected&&<Pressable onPress={()=>setEditor(selected)} style={s.outline}><Text style={s.mono}>Edit</Text></Pressable>}
              <Pressable disabled={!selected} onPress={()=>selected&&goals.incrementCounter(selected)} style={[s.log,{backgroundColor:selected?colors.mahogany:colors.line}]}><Text style={s.logText}>+ Log</Text></Pressable>
            </View>
          </View>
          <View style={[s.aside,desktop&&{flex:1,marginTop:0}]}>
            <Pressable onPress={()=>setSelected(null)} style={s.stats}>
              <View><Text style={s.stat}>{String(percentage).padStart(2,'0')}%</Text><Text style={s.mono}>OVERALL PROGRESS</Text></View>
              <View><Text style={s.statSmall}>{complete}/9</Text><Text style={s.mono}>SECTIONS DONE</Text></View>
            </Pressable>
            <View style={s.progressTrack}><View style={{width:`${percentage}%`,height:5,backgroundColor:colors.harbor}}/></View>
            <View style={s.art}><TextWave style={{width:'100%',backgroundColor:'#FFFFFF'}}/></View>
            <View style={s.footer}><Text style={s.mono}>SESSION / LOCAL</Text><View style={{flexDirection:'row',gap:5}}>{[colors.mist,colors.harbor,colors.cognac,colors.mahogany].map(c=><View key={c} style={{width:15,height:15,backgroundColor:c}}/>)}</View></View>
          </View>
        </View>
      </View>
    </ScrollView>
    {editor&&<GoalEditor key={editor} id={editor} onClose={()=>setEditor(null)}/>}
  </SafeAreaView>;
}
const s=StyleSheet.create({
  safe:{flex:1,backgroundColor:colors.paper},scroll:{padding:24,alignItems:'center',paddingBottom:40},
  page:{width:'100%',maxWidth:1040},top:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',borderBottomWidth:1,borderBottomColor:colors.ink,paddingBottom:14},
  mono:{fontFamily:mono,fontSize:10,color:colors.muted,letterSpacing:.28},heading:{fontWeight:'900',letterSpacing:-3.8,color:colors.ink,textShadowColor:'rgba(22,22,22,.22)',textShadowOffset:{width:.45,height:.45},textShadowRadius:.8},
  main:{gap:28},legend:{width:'100%',flexDirection:'row',justifyContent:'space-between',paddingVertical:10,gap:4,flexWrap:'wrap'},
  quick:{width:'100%',borderTopWidth:2,borderBottomWidth:1,borderBottomColor:colors.line,paddingVertical:16,flexDirection:'row',alignItems:'center',gap:8},
  quickTitle:{fontSize:18,fontWeight:'700',color:colors.ink},outline:{borderWidth:1,borderColor:colors.line,padding:10},log:{paddingHorizontal:14,paddingVertical:14},logText:{color:colors.white,fontFamily:mono,fontSize:13},
  aside:{marginTop:8,gap:14},stats:{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end',gap:12},
  stat:{fontSize:64,lineHeight:62,fontWeight:'900',letterSpacing:-4,color:colors.mahogany},statSmall:{fontWeight:'900',fontSize:36,letterSpacing:-2,color:colors.ink},
  progressTrack:{height:5,backgroundColor:colors.mist},art:{borderWidth:1,borderColor:colors.line,overflow:'hidden',backgroundColor:colors.white},
  footer:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',borderTopWidth:1,borderColor:colors.line,paddingTop:10},
});
