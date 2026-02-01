# 🚀 MeetX

MeetX é uma plataforma moderna de **chamadas em tempo real** onde usuários podem solicitar conversas com especialistas (*Hosts*) pagando por minuto através de uma **moeda interna** chamada **MXC — MeetX Credits**.

O projeto foi pensado para ser **escalável**, **mobile-first** e com UX inspirada em apps como TikTok e Instagram.

---

## 🎯 Objetivo do Projeto

* Conectar usuários a especialistas de forma simples
* Permitir chamadas sob demanda ou agendadas
* Monetização baseada em tempo (MXC / minuto)
* Interface fluida, moderna e intuitiva

---

## 🧠 Conceitos Principais

### 👤 Usuário

* Pode navegar pelo feed
* Solicitar chamadas
* Gerenciar seu perfil

### 🎙️ Host

* Recebe solicitações de chamada
* Define valor em **MXC por minuto**
* Pode atuar como usuário comum também

> ⚠️ Um mesmo usuário pode ser **User e Host** (atualmente ou no futuro)

---

## 💰 Moeda do Sistema

**MXC — MeetX Credits**

* Moeda interna do sistema
* Usuário compra MXC via carteira (futuro)
* Consumo acontece em tempo real durante a chamada

---

## 🧩 Stack Tecnológica

### Frontend

* **Angular 21**
* Standalone Components
* Signals API
* SCSS
* Mobile-first

### Backend (planejado)

* **.NET 10**
* APIs REST
* Autenticação JWT

---

## 📁 Estrutura do Projeto

```txt
src/
├── app/
│   ├── core/
│   │   ├── api/
│   │   ├── auth/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── layout/
│   ├── features/
│   │   ├── auth/
│   │   ├── calls/
│   │   │   └── feed/
│   │   └── profile/
│   ├── shared/
│   ├── app.routes.ts
│   ├── app.config.ts
│   └── app.ts
├── assets/
├── styles.scss
└── main.ts
```

---

## 📱 Funcionalidades Atuais

### ✅ Autenticação

* Login
* Registro
* Guards de rota

### ✅ Layout

* AppLayout com header e menu
* Avatar com dropdown

### ✅ Feed de Chamadas

* Estilo TikTok (1 card por vez)
* Cards centralizados
* Carrossel horizontal de imagens
* Indicador visual (● ● ○)
* Status Online / Offline
* Valor em **MXC / min**

### ✅ Perfil

* Visualização de perfil
* Avatar
* Nome e username
* Bio
* Grid de mídia (imagens e vídeos)

### ✅ Edição de Perfil

* Alterar avatar
* Editar dados básicos

---

## 🧪 Mock de Dados

Atualmente o projeto utiliza **dados mockados** no frontend para:

* Feed de chamadas
* Perfil do usuário

Isso permite evolução rápida da UI antes da integração com API.

---

## 🛣️ Roadmap

* [ ] Upload real de imagens e vídeos
* [ ] Tela de Carteira (MXC)
* [ ] Integração com pagamento
* [ ] Sistema de chamadas em tempo real
* [ ] Conversão User → Host
* [ ] Backend em .NET

---

## 🎨 Design

* Dark mode por padrão
* Gradientes sutis
* Tipografia clean
* Animações suaves

---

## 🧑‍💻 Autor

Projeto desenvolvido como **portfólio avançado** focado em:

* Arquitetura moderna
* Boas práticas Angular
* UX/UI profissional

---

## 📄 Licença

Este projeto é de uso educacional e experimental.

---

🔥 *MeetX — conectando pessoas em tempo real*
