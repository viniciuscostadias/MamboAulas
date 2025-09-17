import { Image, View } from "react-native";
import { Button } from "../../componets/button";
import { Input } from "../../components/input";
import { styles } from "./styles";

export function Home() {
  return (
    <View>
      <Image source={require("../../assets/logo.png")} style={styles.logo} />

      <View style={styles.form}>
        <Input placeholder="O que voce preicsa comprat?" />
        <Button title="Adicionar" />
      </View>
    </View>
  );
}
