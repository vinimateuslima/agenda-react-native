import { Stack } from 'expo-router';
import React from 'react';


import { useColorScheme } from '@/hooks/useColorScheme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
<SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
  <Stack>
    <Stack.Screen name="index"   options={{ headerShown: false }} />
    <Stack.Screen
      name="modal"
      options={{
        presentation: 'modal',
        headerTitle: 'Adicionar Tarefa',
      }}
    />
  </Stack>
</SafeAreaView>


  );
}
