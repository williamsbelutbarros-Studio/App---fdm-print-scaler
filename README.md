<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

## Medidas e escalas

- Selecione **Metros (m)** ou **Centímetros (cm)** em “Unidade da medida”.
- Ao trocar a unidade, o valor é convertido sem mudar a dimensão física: 100 cm = 1 m.
- O campo em milímetros também pode ser editado e permanece sincronizado.
- Os resultados aparecem em m, cm e mm, tanto no modo de porcentagem quanto no modo de escala.
- Exemplo: 10 m (ou 1.000 cm) em escala 1/100 = 0,10 m = 10 cm = 100 mm.

### Validação

Execute `npm test`, `npm run lint` e `npm run build` antes de publicar.

### Publicação na Netlify

O arquivo `netlify.toml` define o comando `npm run build` e a pasta publicada `dist`.
Para atualizar o domínio automaticamente, o projeto existente na Netlify precisa estar
vinculado a este repositório, com a branch `main` como branch de produção e as
compilações/publicações automáticas ativas. O arquivo de configuração, sozinho,
não cria esse vínculo. Após um push, confira o sucesso do deploy no painel da Netlify.

Se a publicação for manual, execute `npm run build` e publique a pasta `dist` no
projeto existente da Netlify.

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/e4aa9cc8-7bb7-4b42-a02b-c65f6740068c

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
