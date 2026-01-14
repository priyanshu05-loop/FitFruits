import React, { JSX } from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Onboarding, { DoneButtonProps } from "react-native-onboarding-swiper";
import LottieView from "lottie-react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { setItem } from "../utils/asyncStorage";

const { width, height } = Dimensions.get("window");

/* 🔹 Define your navigation param list */
type RootStackParamList = {
  Welcome: undefined;
  Signin: undefined;
};

/* 🔹 Typed navigation */
type NavigationType = NavigationProp<RootStackParamList>;

const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation<NavigationType>();

  const handleDone = (): void => {
    setItem("onboarded", "1");
    navigation.navigate("Signin");
  };

  const DoneButton = (props: DoneButtonProps): JSX.Element => {
    return (
      <TouchableOpacity style={styles.doneButton} {...props}>
        <Text>Done</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Onboarding
        onDone={handleDone}
        onSkip={handleDone}
        DoneButtonComponent={DoneButton}
        containerStyles={{ padding: 15 }}
        bottomBarHighlight={false}
        pages={[
          {
            backgroundColor: "#b7e778ff",
            image: (
              <View style={styles.lottie}>
                <LottieView
                  source={require("../assets/animation/firstPage.json")}
                  style={{ width: width * 0.9, height: width }}
                  autoPlay
                  loop
                />
              </View>
            ),
            title: "Freshly Cut. Delivered at Dawn",
            subtitle:
              "Order by midnight. Wake up to fresh, organic fruits at 5 AM",
          },
          {
            backgroundColor: "#788eb6ff",
            image: (
              <View style={styles.lottie}>
                <LottieView
                  source={require("../assets/animation/secondPage.json")}
                  style={{ width: width * 0.9, height: width * 1.2 }}
                  autoPlay
                  loop
                />
              </View>
            ),
            title: "Your Fruits. Your Way.",
            subtitle:
              "Choose fruits, cut style, and portions — add sprouts for extra health",
          },
          {
            backgroundColor: "#82dadaff",
            image: (
              <View style={styles.lottie}>
                <LottieView
                  source={require("../assets/animation/thirdPage.json")}
                  style={{ width: width * 0.9, height: width * 1.3 }}
                  autoPlay
                  loop
                />
              </View>
            ),
            title: "Eat Smart. Stay Healthy",
            subtitle: "Smart fruit picks for immunity, fitness, and wellness",
          },
        ]}
      />
    </View>
  );
};

export default OnboardingScreen;

/* 🔹 Styles */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  lottie: {
    width: width * 0.9,
    height: width,
  },
  doneButton: {
    padding: 20,
    backgroundColor: "white",
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
  },
});
