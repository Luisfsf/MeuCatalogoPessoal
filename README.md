# 📱 Revisão para Avaliação – React Native + Expo

Este documento resume os pontos-chave da avaliação sobre **React Native + Expo**.  
Use como guia rápido de estudo. 🚀

---

## 🔹 1. Arquitetura – O "Porquê"
- **Desenvolvimento Nativo:** código separado para Android (Java/Kotlin) e iOS (Swift/Objective-C).  
  ✅ Performance máxima | ❌ Muito trabalho duplicado  
- **WebView (Cordova, Ionic):** app é um site dentro de um container nativo.  
  ✅ Fácil de portar | ❌ Baixa performance  
- **React Native:** JavaScript → ponte (bridge) → componentes **100% nativos**.  
  ✅ Bom equilíbrio entre reuso e performance  
- **Expo:** abstrai a configuração nativa complexa (build, permissões, setup).  
  ✅ Setup rápido | ❌ Menos flexível em projetos muito avançados  

---

## 🔹 2. Estrutura do Projeto – O "Onde"
### Comandos Essenciais
```bash
npx create-expo-app nome-do-projeto
cd nome-do-projeto
npm start
