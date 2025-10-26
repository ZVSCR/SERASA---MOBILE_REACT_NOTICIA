import React, { useState, useRef } from "react";
import {
  useColorScheme,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Link } from "expo-router";

import { Colors } from "@/constants/Colors";
import { Stack } from "expo-router";
import { NavigationContainer } from "@react-navigation/native";

export default function App() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Olá! Envie uma notícia para eu analisar. 📄" },
  ]);
  const [input, setInput] = useState("");
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? "light"];
  const scrollViewRef = useRef<ScrollView | null>(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    try {
      const res = await fetch("http://192.168.0.103:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      const data = await res.json();

      setMessages([
        ...newMessages,
        { sender: "bot", text: `${data.message} (${data.prediction})` },
      ]);
    } catch (err) {
      setMessages([
        ...newMessages,
        { sender: "bot", text: "⚠️ Erro ao conectar com o servidor." },
      ]);
    }
  };

  return (
    <>
      <View style={[styles.container, { backgroundColor: themeColors.background }]} >
        
        {/* Cabeçalho */}
        <View style={[styles.header, { borderBottomColor: themeColors.icon }]}>
          <Text style={[styles.headerText, { color: themeColors.text }]}>
            Analisador de Notícias 📰
          </Text>
        </View>
      
        {/* Chat */}
        <ScrollView
          style={styles.chatArea}
          ref={scrollViewRef}
          onContentSizeChange={() =>
            scrollViewRef.current?.scrollToEnd({ animated: true })
          }
        >
          {messages.map((msg, i) => (
            <View
              key={i}
              style={[
                styles.messageContainer,
                msg.sender === "user" ? styles.userAlign : styles.botAlign,
              ]}
            >
              <View
                style={[
                  styles.messageBubble,
                  msg.sender === "user"
                    ? {
                        backgroundColor: themeColors.tint,
                      }
                    : {
                        backgroundColor:
                          colorScheme === "dark" ? "#2A2D2E" : "#cdd1d3ff",
                      },
                ]}
              >
                <Text
                  style={{
                    color:
                      msg.sender === "user" ? "#fff" : themeColors.text,
                  }}
                >
                  {msg.text}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Input */}
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 60}
        >
          <View
            style={[
              styles.inputContainer,
              {
                backgroundColor: themeColors.background,
                borderColor: themeColors.icon,
              },
            ]}
          >
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Digite sua notícia..."
              placeholderTextColor={themeColors.text + "80"}
              style={[
                styles.input,
                {
                  backgroundColor:
                    colorScheme === "dark" ? "#2A2D2E" : "#fff",
                  color: themeColors.text,
                },
              ]}
            />
            <TouchableOpacity
              style={[styles.button, { backgroundColor: themeColors.tint }]}
              onPress={sendMessage}
            >
              <Text style={styles.buttonText}>Enviar</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>

    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    alignItems: "center",
  },
  headerText: {
    fontWeight: "600",
    fontSize: 18,
  },
  chatArea: {
    flex: 1,
    padding: 12,
  },
  messageContainer: {
    marginVertical: 4,
  },
  userAlign: {
    alignItems: "flex-end",
  },
  botAlign: {
    alignItems: "flex-start",
  },
  messageBubble: {
    padding: 10,
    borderRadius: 16,
    maxWidth: "80%",
  },
  inputContainer: {
    flexDirection: "row",
    borderTopWidth: 1,
    padding: 8,
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 45,
    borderWidth: 1,
  },
  button: {
    marginLeft: 8,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
