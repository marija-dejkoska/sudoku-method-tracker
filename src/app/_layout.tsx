import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GoalProvider } from '../context/GoalContext';
import { colors } from '../constants/palette';
export default function RootLayout(){
  return <GoalProvider>
    <ThemeProvider value={{...DefaultTheme,colors:{...DefaultTheme.colors,background:colors.paper,card:colors.paper,text:colors.ink,primary:colors.harbor,border:colors.line}}}>
      <StatusBar style="dark"/>
      <Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:colors.paper}}}/>
    </ThemeProvider>
  </GoalProvider>;
}
