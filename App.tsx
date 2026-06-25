import {
  Alert,
  StyleSheet,
  Text,
  Image,
  Button,
  Pressable,
  TouchableOpacity,
  ScrollView,
  Platform,
  ActivityIndicator,
  View,
  Modal,
  TextInput,
} from "react-native";
import { useState } from "react";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { Scale, verticalScale } from "react-native-size-matters";
import React from "react";

import AntDesign from "@expo/vector-icons/AntDesign";

export function App2() {
  const onButtonPress = () => Alert.alert("Button Pressed");
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          // horizontal={true}
          // showsHorizontalScrollIndicator={false}
        >
          <Text style={styles.text1}>Hi</Text>
          <Text style={{ textAlign: "center" }}>
            This is {Platform.OS === "ios" ? "IOS" : "Android"} device
          </Text>
          <Text numberOfLines={5} style={{ padding: 20, fontSize: 20 }}>
            Lorem ipsum dolor sit amet consectetur{" "}
            <Text
              style={{ color: "red" }}
              onPress={() => {
                return Alert.alert("I am pressed");
              }}
            >
              Press Here
            </Text>{" "}
            elit. Mollitia tempora odit impedit dicta ab, sit commodi cum
            delectus illo quia quod laborum aliquid quo aliquam maxime ipsa
            dolor eos autem voluptas ipsum necessitatibus cumque repellat odio
            aperiam! Quidem iusto fuga maiores delectus perferendis obcaecati
            illum saepe nisi. Tenetur ab a totam, atque, dolorem dolor veritatis
            quam quae commodi praesentium rem earum quisquam, aut
            necessitatibus! Delectus perspiciatis sequi voluptatum id eos quod
            optio, repellat accusantium. Doloribus, dolore porro non ipsum
            aperiam tempore ex! Eius quae repellendus commodi facilis sit.
            Repudiandae repellat ab quaerat, optio distinctio consequatur vel
            inventore sunt error reprehenderit.
          </Text>
          <Image
            style={styles.imageStyle}
            source={require("./assets/icon.png")}
          />
          <TouchableOpacity onPress={onButtonPress}>
            <Image
              source={{ uri: "https://picsum.photos/200/300" }}
              style={styles.imageStyle}
            />
          </TouchableOpacity>
          <Image
            source={{ uri: "https://picsum.photos/200/300" }}
            style={styles.imageStyle}
          />
          <Image
            source={{ uri: "https://picsum.photos/200/300" }}
            style={styles.imageStyle}
          />
          <Pressable onPress={onButtonPress}>
            <Image
              source={{ uri: "https://picsum.photos/200/300" }}
              style={styles.imageStyle}
            />
          </Pressable>

          <Button title={"Press Me"} onPress={onButtonPress} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// export default function App() {
//   return (
//     <SafeAreaProvider>
//       <SafeAreaView>
//         <ActivityIndicator />
//         <ActivityIndicator size={"large"} color={"blue"} />
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// }

// export default function App() {
//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <View style={styles.view1}>
//           <Text style={styles.text}>Text 1</Text>
//           <Text style={styles.text}>Text 2</Text>
//         </View>
//         <View style={styles.view2}>
//           <View style={styles.childView}></View>
//         </View>
//         <View style={styles.view3}></View>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// }

// export default function App() {
//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <View
//           style={{
//             flex: 1,
//             flexDirection: "row",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <View
//             style={{ width: 50, height: 50, backgroundColor: "red" }}
//           ></View>
//           <View
//             style={{
//               width: 50,
//               height: 50,
//               position: "absolute",
//               top: 20,
//               left: 20,
//               backgroundColor: "black",
//             }}
//           ></View>
//           <View
//             style={{ width: 50, height: 50, backgroundColor: "magenta" }}
//           ></View>
//         </View>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// }

// export default function App() {
//   const [counter, setCounter] = useState(20);
//   const [isModal, setModel] = useState(false);
//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <Button
//           title={"Increase"}
//           onPress={() => setCounter((prev) => prev + 1)}
//         />
//         <Text style={{ fontSize: 100 }}>{counter}</Text>
//         <Button
//           title={"Decrease"}
//           onPress={() => setCounter((prev) => prev - 1)}
//         />
//         <Button onPress={() => setModel(true)} title={"Open Modal"} />
//         <Modal animationType="slide" visible={isModal}>
//           <Text>Hi, inside Model</Text>
//           <Button onPress={() => setModel(false)} title={"Close Modal"} />
//           <AntDesign
//             name="close"
//             size={24}
//             color="black"
//             onPress={() => setModel(false)}
//           />
//         </Modal>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// }

export default function App() {
  const [counter, setCounter] = useState(20);
  const [isModal, setModel] = useState(false);
  const [name, setName] = useState("");
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <TextInput
          style={{
            width: "80%",
            height: 40,
            borderColor: "black",
            borderWidth: 1,
            borderRadius: 4,
            paddingLeft: 5,
            paddingVertical: 10,
          }}
          placeholder="Name"
          value={name}
          onChangeText={setName}
          keyboardType="default"
          multiline
          secureTextEntry
        />
        <Text>My name is {name} </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text1: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 50,
  },
  text: { fontSize: 50 },
  imageStyle: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  view1: {
    width: 200,
    height: 200,
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
  },
  view2: {
    width: 150,
    height: 150,
    backgroundColor: "#000000",
    marginVertical: 20,
    paddingTop: 20,
  },
  view3: {
    width: 150,
    height: 150,
    backgroundColor: "blue",
  },
  childView: {
    width: 50,
    height: 50,
    backgroundColor: "blue",
  },
});
