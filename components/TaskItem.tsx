import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

export type Task = {
  id: string;
  title: string;
  done: boolean;
};

type Props = {
    task: Task;
    onToggle: (id: string) => void;
};

export default function TaskItem({ task, onToggle }: Props) {
  return (
    <TouchableOpacity
      style={styles.item}
      onPress={() => onToggle(task.id)}
    >
      <Text style={[styles.text, task.done && styles.doneText]}>
        {task.title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 15,
    borderBottomWidth: 1,
  },
  text: {
    fontSize: 18,
  },
  doneText: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});