import { Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";

export function Button({ title }) {
  return (
    <TouchableOpacity styles={styles.container}>
      <Text styles={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}
