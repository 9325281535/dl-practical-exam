# Deep Learning Practical Exam — Easy Reference Guide

A single-page, scrollable, copy-ready static web app containing all **15 Deep Learning Practical Lab Exam Python Solutions** (`Q01`–`Q15`) and the **4-Template Quick Memorization Cheat-Sheet**.

## Contents

1. **Tabular & MLP Group**: `Q01` Data Preprocessing, `Q02` MLP Classification, `Q03` Learning Rate & Epochs Effect
2. **Sequence Models Group**: `Q04` LSTM Time-Series, `Q05` RNN, `Q06` LSTM, `Q07` GRU Classification
3. **Keras CNN & Pre-trained Models**: `Q08` Disease CNN, `Q10` VGG16, `Q11` ResNet50, `Q12` EfficientNetB0
4. **PyTorch, BERT & Audio**: `Q09` AlexNet, `Q13` BERT Sentiment Analysis, `Q14` Vision Transformer (ViT), `Q15` Audio Classification

## Features

- Continuously scrollable single-page ("openpage") view of all 15 questions and Python solutions
- One-click **Copy Code**, **Copy Q+Code**, and **Copy All (15)** buttons
- Non-selectable line numbers so manual text selection copies clean Python code
- Live search, template group filters, sticky index navigation, and Light/Dark mode

## Run Locally

Open `index.html` directly in any browser or serve with Python:

```bash
python -m http.server 8000
```

## Deploy on Render

Configured via [`render.yaml`](render.yaml) as a **Static Site** with `staticPublishPath: .` and no build step required.
