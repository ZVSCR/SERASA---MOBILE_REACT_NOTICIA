import React from "react";
import {
  useColorScheme,
  View,
  Text,
  StyleSheet,
} from "react-native";
import { Colors } from "@/constants/Colors";

export default function AboutScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? "light"];

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Cabeçalho igual ao app principal */}
      <View style={[styles.header, { borderBottomColor: themeColors.icon }]}>
        <Text style={[styles.headerText, { color: themeColors.text }]}>
          Sobre o Projeto
        </Text>
      </View>

      {/* Conteúdo minimalista */}
      <View style={styles.simpleContent}>
        <Text style={[styles.simpleTitle, { color: themeColors.text }]}>
          Analisador de Notícias
        </Text>
        
        <Text style={[styles.simpleText, { color: themeColors.text }]}>
          Este aplicativo foi desenvolvido como parte de um projeto acadêmico voltado à detecção de fake news utilizando técnicas de aprendizado de máquina.
        </Text>
        
        <Text style={[styles.simpleText, { color: themeColors.text }]}>
          O objetivo principal é promover educação digital, pensamento crítico e combate à desinformação por meio da tecnologia.
        </Text>

        <View style={[styles.simpleFooter, { borderTopColor: themeColors.icon }]}>
          <Text style={[styles.simpleFooterText, { color: themeColors.text }]}>
            Combatendo a desinformação com tecnologia
          </Text>
        </View>
      </View>

    </View>

  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    alignItems: "center",
  },
  headerText: {
    fontWeight: "600",
    fontSize: 18,
  },
  scrollContent: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 30,
  },
  simpleContent: {
    width: "100%",
    maxWidth: 400,
    alignSelf: "center",
  },
  simpleTitle: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  simpleText: {
    fontSize: 15,
    lineHeight: 20,
    textAlign: "center",
    marginBottom: 12,
  },
  simpleFooter: {
    borderTopWidth: 1,
    paddingTop: 20,
    marginTop: 20,
    width: "100%",
    alignItems: "center",
  },
  simpleFooterText: {
    fontSize: 13,
    fontStyle: "italic",
    textAlign: "center",
  },
});