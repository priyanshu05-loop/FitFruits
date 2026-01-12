import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * Store a string value in AsyncStorage
 */
export const setItem = async (key: string, value: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    console.log("Error setting data to async storage", error);
  }
};

/**
 * Get a string value from AsyncStorage
 */
export const getItem = async (
  key: string
): Promise<string | null | undefined> => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value;
  } catch (error) {
    console.log("Error getting data from async storage", error);
  }
};

/**
 * Remove a value from AsyncStorage
 */
export const removeItem = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.log("Error removing item from async storage", error);
  }
};
