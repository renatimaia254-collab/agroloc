# 🎨 Como gerar as imagens (logo + tratores) por IA

O site já está **totalmente preparado**. O script de geração funciona — só falta a
conta da OpenAI ter **crédito/limite de pagamento** disponível.

## ✅ Passo 1 — Liberar o pagamento na OpenAI
1. Acesse **platform.openai.com** → menu **Settings → Billing**.
2. Adicione um cartão / crédito (**Add payment method**).
3. Em **Limits**, confira o "monthly budget" (limite mensal) — se estiver 0, aumente.
   > Gerar a logo + 13 imagens custa cerca de **US$ 1 a 2** (centavos por imagem).

## 🔐 Passo 2 — Criar uma chave NOVA (as anteriores foram expostas no chat)
1. Em **API Keys**, **revogue** as chaves antigas (a comum e principalmente a de **admin**).
2. Clique em **Create new secret key**, copie a chave nova (começa com `sk-...`).

## ▶️ Passo 3 — Rodar o gerador (no terminal do VS Code)
Estando na pasta do site (`locacao-tratores`), rode:

```powershell
$env:OPENAI_API_KEY="COLE_SUA_CHAVE_NOVA_AQUI"
node scripts/gerar-imagens.mjs
```

As imagens são salvas automaticamente em **assets/img/** com os nomes certos
(`logo.png`, `trator-50cv.png`, `trator-75cv.png`, ...). O site já aponta para elas —
é só recarregar a página (Ctrl+F5).

## ⚙️ Trocar o modelo (opcional)
Sua conta tem vários modelos de imagem. Para usar um mais novo:
```powershell
$env:IMG_MODEL="gpt-image-1.5"   # ou gpt-image-2
node scripts/gerar-imagens.mjs
```

## 💡 Observações
- Enquanto as imagens não são geradas, o site **não quebra**: a logo usa a versão
  vetorial (SVG) e os cards mostram um ícone de trator. Tudo funciona normal.
- Para regenerar só algumas imagens, apague os arquivos que quer refazer em
  `assets/img/` e rode o script de novo (ele recria todos).
