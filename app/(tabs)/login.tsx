import { Text } from "@/components/ui/text";
import { TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
  return (
    <View className="flex-1 justify-center items-center px-5 bg-[#f8f9fa]">
      <Text className="text-[28px] font-bold mb-5 text-[#222]">
        Welcome Back
      </Text>

      <Text className="text-[16px] text-[#666] mb-[30px]">
        Login to continue
      </Text>

      {/* <Input
        placeholder="Username"
        className="h-[50px] w-full border rounded-[10px] mb-[15px] px-[15px] bg-white"
      />
      <Input
        placeholder="Password"
        secureTextEntry
        className="h-[50px] w-full border  rounded-[10px] mb-[15px] px-[15px] bg-white"
      /> */}

      <TouchableOpacity
        onPress={() => alert("Login pressed")}
        className="bg-[coral] py-[14px] rounded-[10px] w-full items-center mt-[10px] shadow shadow-black/10"
      >
        <Text className="text-white text-[16px] font-semibold">Login</Text>
      </TouchableOpacity>

      <Text className="mt-[20px] text-[14px] text-[#444]">
        Don’t have an account?{" "}
        <Text className="text-[coral] font-semibold">Sign Up</Text>
      </Text>
    </View>
  );
}
