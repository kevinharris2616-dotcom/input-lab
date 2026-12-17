import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FOODS = ['Adobo', 'Sinigang', 'Lechon', 'Halo-halo', 'Pancit'];

export default function App() {
  // Step 1: name input
  const [name, setName] = useState('');

  // Step 2: age input
  const [age, setAge] = useState('');

  // Step 3: counter
  const [count, setCount] = useState(0);

  // Step 5: dark mode
  const [isDark, setIsDark] = useState(false);

  const theme = isDark ? darkColors : lightColors;

  // Everything that used to be "above the list" now lives in the
  // FlatList's ListHeaderComponent (see the layout hint in the lab).
  const ListHeader = () => (
    <View>
      <Text style={[styles.title, { color: theme.text }]}>Input Lab</Text>

      {/* Step 1: TextInput + state + greeting */}
      <Text style={[styles.label, { color: theme.text }]}>Your name</Text>
      <TextInput
        style={[styles.input, { borderColor: theme.border, color: theme.text }]}
        placeholder="e.g. Juan"
        placeholderTextColor={theme.placeholder}
        value={name}
        onChangeText={setName}
      />
      {name.length > 0 && (
        <Text style={[styles.greeting, { color: theme.text }]}>
          Hello, {name}!
        </Text>
      )}

      {/* Step 2: second TextInput with props */}
      <Text style={[styles.label, { color: theme.text }]}>
        Age (numeric keyboard)
      </Text>
      <TextInput
        style={[styles.input, { borderColor: theme.border, color: theme.text }]}
        placeholder="e.g. 19"
        placeholderTextColor={theme.placeholder}
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      {/* Step 3: counter with Button */}
      <Text style={[styles.label, { color: theme.text }]}>Counter</Text>
      <View style={styles.counterRow}>
        <Button title="-" onPress={() => setCount((c) => c - 1)} />
        <Text style={[styles.counterText, { color: theme.text }]}>{count}</Text>
        <Button title="+" onPress={() => setCount((c) => c + 1)} />
      </View>

      {/* Step 4: Pressable with pressed-state style, resets counter */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressableButton,
          { backgroundColor: pressed ? '#555555' : '#2e2e2e' },
        ]}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* Step 5: Switch for Dark Mode */}
      <View style={styles.switchRow}>
        <Text style={[styles.label, { color: theme.text, marginBottom: 0 }]}>
          Dark Mode
        </Text>
        <Switch value={isDark} onValueChange={setIsDark} />
      </View>

      {/* Step 6: Alert */}
      <Button
        title="SHOW ALERT"
        onPress={() =>
          Alert.alert('Hello!', 'You pressed the alert button.', [
            { text: 'OK' },
          ])
        }
      />

      <Text style={[styles.label, { color: theme.text, marginTop: 20 }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Step 7: FlatList with renderItem + keyExtractor */}
      <FlatList
        data={FOODS}
        keyExtractor={(item) => item}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.listContent}
        renderItem={({ item, index }) => (
          <Text style={[styles.foodItem, { color: theme.text, borderColor: theme.border }]}>
            {index + 1}. {item}
          </Text>
        )}
      />
    </SafeAreaView>
  );
}

const lightColors = {
  background: '#ffffff',
  text: '#111111',
  border: '#cccccc',
  placeholder: '#999999',
};

const darkColors = {
  background: '#121212',
  text: '#f2f2f2',
  border: '#444444',
  placeholder: '#777777',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    marginBottom: 6,
    marginTop: 14,
  },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
  },
  greeting: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counterText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  pressableButton: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  pressableText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 16,
  },
  foodItem: {
    fontSize: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
}); 