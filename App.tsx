import React, { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import TaskItem, { Task } from "./components/TaskItem";

const STORAGE_KEY = "TODOTASKS";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");

   useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks();
  }, [tasks]);

  const loadTasks = async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) {
      setTasks(JSON.parse(data));
    }
  };

  const saveTasks = async () => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  };

  const addTask = () => {
    if (!text.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: text,
      done: false,
    };

    setTasks([...tasks, newTask]);
    setText("");
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="New task..."
        value={text}
        onChangeText={setText}
      />

      <Button title="Add" onPress={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
});
