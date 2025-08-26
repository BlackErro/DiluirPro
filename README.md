# DiluirPro 🎨

Aplicação mobile e web para cálculos de diluição de tintas, consumo e planejamento de demãos.

## 📱 Funcionalidades

- **Calculadora de Diluição**: Calcule a proporção correta de tinta, componentes e thinner
- **Cálculo de Consumo**: Determine a quantidade de tinta necessária por área
- **Planejamento de Demãos**: Organize o cronograma de aplicação
- **Registro de Produtos**: Gerencie catálogo de tintas e suas especificações
- **Controle de Tempo**: Monitore tempos de secagem e indução

## 🚀 Tecnologias

- **React Native** com Expo
- **TypeScript** para tipagem
- **React Navigation** para navegação
- **Expo Vector Icons** para ícones
- **Metro Bundler** para web

## 📦 Instalação

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Expo CLI

### Passos

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/DiluirPro.git
cd DiluirPro
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npx expo start
```

## 🌐 Executando

### Web
```bash
npx expo start --web
```
Acesse: `http://localhost:8081`

### Mobile
1. Instale o **Expo Go** no seu dispositivo
2. Execute `npx expo start`
3. Escaneie o QR code com o Expo Go

## 📁 Estrutura do Projeto

```
DiluirPro/
├── src/
│   ├── components/
│   │   └── Navigation.tsx      # Configuração de navegação
│   ├── screens/
│   │   ├── HomeScreen.tsx       # Tela principal
│   │   ├── DilutionScreen.tsx   # Calculadora de diluição
│   │   ├── ConsumptionScreen.tsx # Cálculo de consumo
│   │   ├── CoatPlanningScreen.tsx # Planejamento de demãos
│   │   ├── ProductsScreen.tsx   # Registro de produtos
│   │   └── TimeControlScreen.tsx # Controle de tempo
│   ├── types/
│   │   └── index.ts            # Definições de tipos
│   └── utils/
│       └── calculations.ts     # Funções de cálculo
├── assets/                     # Imagens e ícones
├── App.tsx                     # Componente principal
├── app.json                    # Configuração do Expo
└── package.json               # Dependências
```

## 🎯 Como Usar

### Calculadora de Diluição
1. Selecione o tipo de tinta
2. Informe a proporção de mistura
3. Digite a quantidade desejada
4. Obtenha as quantidades de cada componente

### Cálculo de Consumo
1. Informe a área a ser pintada
2. Selecione o produto
3. Defina a espessura da tinta
4. Calcule o volume necessário

### Planejamento de Demãos
1. Configure o número de demãos
2. Defina intervalos entre aplicações
3. Gere cronograma de execução

## 🔧 Configuração para Web

O projeto inclui configurações específicas para execução web:

- `index.web.js`: Ponto de entrada web
- `app.json`: Configurações do Metro Bundler
- Dependências web: `react-dom`, `@expo/webpack-config`, `@expo/metro-runtime`

## 📱 Compatibilidade

- **iOS**: iPhone e iPad
- **Android**: Dispositivos Android 5.0+
- **Web**: Navegadores modernos (Chrome, Firefox, Safari, Edge)

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ para profissionais da área de pintura e acabamento.

---

**DiluirPro** - Simplificando cálculos de pintura profissional 🎨