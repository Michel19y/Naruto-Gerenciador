import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

// Cor Dourado Alaranjado
const ACCENT_COLOR = '#f59e0b';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        // A cor padrão é definida aqui, mas será sobrescrita abaixo
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          // ⭐️ CORREÇÃO: Define a cor do texto/título da aba ativa
          tabBarActiveTintColor: ACCENT_COLOR, 
          // Mantém a cor do ícone no dourado alaranjado
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={ACCENT_COLOR} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
