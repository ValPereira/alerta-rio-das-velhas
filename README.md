# Alerta Rio das Velhas – Raposos/MG

Aplicativo Web Progressivo (PWA) leve, acessível e gratuito desenvolvido para apoiar a comunidade de **Raposos/MG** na prevenção e resposta rápida a enchentes do Rio das Velhas.

Projeto desenvolvido no âmbito da **Prática Extensionista II (PEX II)** do curso Superior de Tecnologia em **Análise e Desenvolvimento de Sistemas** (Faculdade Descomplica), em parceria com a **Secretaria Municipal de Segurança, Defesa Civil e Trânsito de Raposos**.

---

## 🎯 Motivação

O município de Raposos possui aproximadamente 17 mil habitantes e convive com o histórico de cheias sazonais do Rio das Velhas, agravadas pelo volume de chuvas em cidades vizinhas mais altas (Rio Acima, Itabirito e Nova Lima). 

Considerando o contexto socioeconômico local e a necessidade de uma solução viável com **custo financeiro zero**, o aplicativo foi projetado para rodar como um PWA diretamente no navegador — sem ocupar memória do celular, com baixíssimo consumo de dados e funcionamento offline para consultas essenciais.

---

## ✨ Principais Funcionalidades

- **Farol de Risco Comunitário (4 níveis):** Sistema visual intuitivo em cores (**Normal**, **Atenção**, **Alerta** e **Inundação**) com mensagens humanizadas e diretas, sem jargões técnicos complexos.
- **Modo Idoso (`A+`):** Botão de acessibilidade fixo no cabeçalho que aumenta globalmente o tamanho de todas as fontes em cerca de 28%, facilitando a leitura para pessoas idosas ou com baixa visão. A preferência fica salva localmente no dispositivo.
- **Abrigos Oficiais e Pontos Críticos (Offline):** Lista dos **5 abrigos escolares oficiais** (3 escolas municipais e 2 estaduais, em fase de confirmação final de endereços pela Defesa Civil), além das áreas historicamente atingidas pelas cheias e pontos de gargalo/bloqueio a evitar.
- **Guia Pet Seguro (Cães e Gatos):** Orientações práticas que se atualizam automaticamente conforme o nível do farol de risco — reforçando cuidados vitais, como nunca deixar cães presos no quintal em situações críticas e transportar gatos exclusivamente em caixas fechadas.
- **Emergência e Compartilhamento Rápido:**
  - Botões diretos para discagem gratuita: **199** (Defesa Civil) e **193** (Corpo de Bombeiros).
  - Compartilhamento de resumo em texto simples para o **WhatsApp**, permitindo avisar familiares e vizinhos mesmo com conexão instável.
- **Alerta Oficial por SMS (40199):** Instrução clara e direta para que moradores ativem gratuitamente o recebimento de alertas oficiais da Defesa Civil via SMS (ideal para quem utiliza celulares mais simples ou está sem internet).

---

## 🔒 Privacidade e Conformidade com a LGPD

O aplicativo segue rigorosamente o princípio da minimização de dados da **Lei Geral de Proteção de Dados (LGPD)**:
- **Nenhum dado pessoal sensível é coletado ou enviado a servidores externos** (sem CPF, nome completo, telefone ou rastreamento por GPS).
- As preferências do usuário (bairro/área de atenção, presença de pets e ativação do Modo Idoso) são armazenadas **exclusivamente na memória local do navegador** (`localStorage`).

---

## 🛠️ Arquitetura e Tecnologias

- **Front-end / PWA:** React, TypeScript e Vite (gerado em ambiente ágil para prototipagem e validação rápida).
- **Persistência Local:** Web Storage API (`localStorage`).
- **Comunicação Externa:** Protocolo nativo `tel:` para chamadas de emergência e API de compartilhamento de texto para WhatsApp.
- **Custo de Infraestrutura:** Zero (sem necessidade de bancos de dados pagos, servidores dedicados ou gateways de SMS privados).

---

## 🎓 Sobre a PEX II e Validação Institucional

Este projeto compõe a entrega prática da disciplina **Prática Extensionista II (PEX II)**, que busca conectar o conhecimento acadêmico às demandas reais da comunidade local.

Os requisitos, a linguagem humanizada dos alertas, a inclusão do guia para animais de estimação e a arquitetura de baixo custo foram alinhados com o **Sr. Marcelo Soares de Jesus**, Secretário Municipal de Segurança, Defesa Civil e Trânsito de Raposos/MG, com encaminhamento oficial da proposta à Prefeitura Municipal.

---

## 👩‍💻 Autora

**Valmira Maria Rozalino Pereira**  
Estudante de Análise e Desenvolvimento de Sistemas – Faculdade Descomplica  
[GitHub (@ValPereira)](https://github.com/ValPereira)
