import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, colorNames, mono, sectionColors } from '../constants/palette';
import { useGoals } from '../context/GoalContext';
import { frequencies, frequencyLabel, isCenter, sectionOf, type Frequency } from '../utils/goals';

export default function GoalEditor({id,onClose}:{id:string;onClose:()=>void}) {
  const goals=useGoals();
  const [name,setName]=useState(goals.names[id]??'');
  const [target,setTarget]=useState(String(goals.targets[id]??1));
  const [frequency,setFrequency]=useState<Frequency>(goals.frequencies[id]??'daily');
  const [color,setColor]=useState(goals.sectionColor(sectionOf(id)));
  const number=Number(target);
  const valid=Number.isInteger(number)&&number>=1&&number<=9999;
  function save(){
    if(!valid)return;
    goals.updateGoal(id,{name,target:number,frequency});
    if(isCenter(id))goals.updateSectionColor(sectionOf(id),color);
    onClose();
  }
  return <Modal visible transparent animationType="fade" onRequestClose={onClose}>
    <View style={s.overlay}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Cancel editing"/>
      <ScrollView style={s.panel} keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:16}}>
        <View style={s.row}><Text style={s.title}>edit goal.</Text><Pressable onPress={onClose} accessibilityLabel="Close"><Text style={s.close}>×</Text></Pressable></View>
        <Text style={s.label}>NAME</Text>
        <TextInput style={s.input} value={name} onChangeText={setName} placeholder={goals.nameOf(id)} placeholderTextColor={colors.muted} maxLength={70}/>
        <Text style={s.label}>TARGET</Text>
        <View style={s.row}>
          <Pressable style={s.step} onPress={()=>setTarget(String(Math.max(1,(Number(target)||1)-1)))}><Text style={s.close}>−</Text></Pressable>
          <TextInput style={[s.input,{flex:1,textAlign:'center'}]} value={target} onChangeText={setTarget} keyboardType="number-pad" maxLength={4} accessibilityLabel="Target amount"/>
          <Pressable style={s.step} onPress={()=>setTarget(String(Math.min(9999,(Number(target)||0)+1)))}><Text style={s.close}>+</Text></Pressable>
        </View>
        <Text style={s.label}>REPEAT EVERY</Text>
        <View style={s.row}>{frequencies.map(f=><Pressable key={f} onPress={()=>setFrequency(f)} style={[s.option,frequency===f&&s.active]} accessibilityState={{selected:frequency===f}}><Text style={[s.optionText,frequency===f&&{color:colors.white}]}>{frequencyLabel[f]}</Text></Pressable>)}</View>
        {isCenter(id)&&<><Text style={s.label}>SECTION COLOR</Text><View style={s.row}>{sectionColors.map((c,i)=><Pressable key={c} accessibilityLabel={colorNames[i]} accessibilityState={{selected:color===c}} onPress={()=>setColor(c)} style={[s.swatch,{backgroundColor:c},color===c&&{borderWidth:3,borderColor:colors.ink}]}/>)}</View></>}
        {!valid&&<Text style={{color:colors.cognac}}>Enter a whole number from 1 to 9999.</Text>}
        <Pressable onPress={save} disabled={!valid} style={[s.save,!valid&&{opacity:.5}]}><Text style={s.saveText}>Save changes  →</Text></Pressable>
      </ScrollView>
    </View>
  </Modal>;
}
const s=StyleSheet.create({
  overlay:{flex:1,backgroundColor:'rgba(52,32,25,.42)',justifyContent:'center',alignItems:'center',padding:20},
  panel:{backgroundColor:colors.paper,width:'100%',maxWidth:420,maxHeight:'88%',flexGrow:0,padding:24,borderWidth:1,borderColor:colors.ink},
  row:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8},
  title:{fontSize:36,fontWeight:'900',letterSpacing:-2,color:colors.ink},
  close:{fontSize:26,color:colors.ink},label:{fontFamily:mono,fontSize:11,color:colors.muted,letterSpacing:1},
  input:{borderWidth:1,borderColor:colors.line,padding:12,color:colors.ink,backgroundColor:colors.white,fontSize:17},
  step:{width:45,height:45,borderWidth:1,borderColor:colors.line,alignItems:'center',justifyContent:'center'},
  option:{flex:1,borderWidth:1,borderColor:colors.line,paddingVertical:12,alignItems:'center'},
  active:{backgroundColor:colors.mahogany,borderColor:colors.mahogany},optionText:{fontFamily:mono,color:colors.ink,fontSize:12},
  swatch:{flex:1,height:45,borderWidth:1,borderColor:colors.line},
  save:{backgroundColor:colors.ink,padding:16,alignItems:'center',marginBottom:12},saveText:{color:colors.white,fontFamily:mono,fontSize:14}
});
