# DOT Digital Group — EdTech

Site de uma página só: hero, vídeo, carrossel de imagens, texto com imagem, cards, FAQ, duas atividades e player de áudio.

---

## Como abrir o projeto

Não precisa instalar dependências nem rodar build.

**Importante:** não abra o `index.html` com duplo clique no Explorer. O navegador costuma bloquear o JavaScript assim.

Use um servidor local. Duas formas simples:

1. **Live Server** (extensão no VS Code): botão direito no `index.html` → “Open with Live Server”.

2. **Terminal**, na pasta do projeto:

```bash
npx --yes serve .
```

Depois entre em `http://localhost:3000` no navegador.

Com Python:

```bash
python -m http.server 8080
```

Aí use `http://localhost:8080`.

---

## O que foi usado (resumo)

- **Só HTML, CSS e JavaScript** — sem React e sem ferramenta de empacotamento.
- **Um arquivo JS por função** — slider, vídeo, áudio, etc. O `main.js` só liga tudo.
- **Vídeo** — o YouTube só carrega depois que a pessoa clica para assistir.
- **Carrossel** — lista de imagens no `slider.js`; dá para trocar os links ali.
- **Atividades** — ao dar **F5** na página, o texto e as marcas da objetiva zeram de novo.
- **Acessibilidade** — alguns textos escondidos para leitor de tela e atributos `aria` onde ajuda.

---

## Pastas e arquivos

```
├── index.html     → conteúdo e seções da página
├── css/           → reset + estilos (quase tudo no style.css)
├── js/
│   ├── main.js    → inicia os componentes
│   ├── lib/       → chaves do armazenamento das atividades
│   └── components/→ lógica de cada bloco
└── assets/        → imagens e ícones
```

Quer mudar texto? **index.html.**  
Quer mudar cor ou layout? **css/style.css.**  
Quer mudar comportamento? **js/components/.**

---

Se o site abrir “sem JavaScript”, quase sempre é porque ainda está em `file://`. Suba com servidor de novo.
