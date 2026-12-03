window.EXAM_DATA = {
  title: "DEEP LEARNING PRACTICAL EXAM",
  subtitle: "15 Easy, Concise & Ready-to-Run Python Solutions",
  tagline: "Designed with shared templates & minimal lines for fast exam memorization",
  groups: [
    {
      id: "tabular",
      name: "1. Tabular & MLP Group (Q1, Q2, Q3)",
      shortName: "Tabular & MLP",
      summary:
        "load_iris() -> StandardScaler() -> train_test_split() -> Sequential([Dense(32), Dense(16), Dense(3, 'softmax')]). Q3 simply loops over learning rates [0.1, 0.01, 0.001]."
    },
    {
      id: "sequence",
      name: "2. Sequence Models Group (Q4, Q5, Q6, Q7)",
      shortName: "Sequence Models",
      summary:
        "Q5 (SimpleRNN), Q6 (LSTM), and Q7 (GRU) use 99% IDENTICAL code on IMDB sequences — you only change ONE layer name! Q4 uses LSTM(32) + Dense(1) on a sine wave."
    },
    {
      id: "keras-cnn",
      name: "3. Keras CNN & Pre-trained Models (Q8, Q10, Q11, Q12)",
      shortName: "Keras CNN",
      summary:
        "Q10 (VGG16), Q11 (ResNet50), and Q12 (EfficientNetB0) are 99% IDENTICAL! Plus Q8–Q12 & Q14 all share the exact same 5-line sklearn metrics block."
    },
    {
      id: "pytorch-nlp-audio",
      name: "4. PyTorch Pre-trained, BERT & Audio (Q9, Q13, Q14, Q15)",
      shortName: "PyTorch, BERT & Audio",
      summary:
        "Q9 (AlexNet) & Q14 (Vision Transformer) share the exact same PyTorch loop. Q13 fine-tunes bert-base-uncased; Q15 extracts STFT spectrograms in TensorFlow."
    }
  ],
  questions: [
    {
      id: "Q01",
      number: 1,
      title: "Data Preprocessing",
      group: "tabular",
      groupLabel: "Tabular & MLP",
      problem:
        "Load a sample dataset and perform data preprocessing, normalization, train-test splitting, and visualization.",
      tip: "Uses built-in Iris dataset — no external CSV file required.",
      code: String.raw`import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split

# 1. Load dataset & preprocess missing values
data = load_iris()
df = pd.DataFrame(data.data, columns=data.feature_names)
df['target'] = data.target
df = df.fillna(df.mean())          # Handle missing values
df = df.drop_duplicates()          # Remove duplicates

# 2. Normalization (Standardization)
X = df.drop('target', axis=1)
y = df['target']
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# 3. Train-Test Split (80% train, 20% test)
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42
)
print("Train shape:", X_train.shape, "Test shape:", X_test.shape)

# 4. Visualization
plt.figure(figsize=(6, 4))
plt.scatter(X_scaled[:, 0], X_scaled[:, 1], c=y, cmap='viridis')
plt.xlabel(data.feature_names[0])
plt.ylabel(data.feature_names[1])
plt.title("Normalized Iris Dataset")
plt.colorbar(label="Class")
plt.show()`
    },
    {
      id: "Q02",
      number: 2,
      title: "MLP Classification",
      group: "tabular",
      groupLabel: "Tabular & MLP",
      problem:
        "Implement an MLP model using TensorFlow/Keras to classify the Iris or Wine dataset and evaluate its performance.",
      tip: "Swap load_iris() with load_wine() if asked for the Wine dataset (both have 3 classes!).",
      code: String.raw`import tensorflow as tf
from tensorflow.keras import Sequential
from tensorflow.keras.layers import Dense
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# 1. Load & prepare data (use load_wine() for Wine dataset)
X, y = load_iris(return_X_y=True)
X = StandardScaler().fit_transform(X)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 2. Build MLP Model
model = Sequential([
    Dense(32, activation='relu', input_shape=(X.shape[1],)),
    Dense(16, activation='relu'),
    Dense(3, activation='softmax')
])

# 3. Compile & Train
model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])
model.fit(X_train, y_train, epochs=30, batch_size=16, verbose=1)

# 4. Evaluate
loss, acc = model.evaluate(X_test, y_test, verbose=0)
print(f"Test Loss: {loss:.4f} | Test Accuracy: {acc:.4f}")`
    },
    {
      id: "Q03",
      number: 3,
      title: "Forward and Backpropagation (Effect of Learning Rate / Epochs)",
      group: "tabular",
      groupLabel: "Tabular & MLP",
      problem:
        "Implement an MLP model using TensorFlow/Keras and observe the effect of learning rate or epochs on model performance.",
      tip: "Reuses the exact same MLP from Q2 inside a simple loop over learning rates.",
      code: String.raw`import matplotlib.pyplot as plt
from tensorflow.keras import Sequential
from tensorflow.keras.layers import Dense
from tensorflow.keras.optimizers import Adam
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X, y = load_iris(return_X_y=True)
X = StandardScaler().fit_transform(X)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

learning_rates = [0.1, 0.01, 0.001]
plt.figure(figsize=(7, 4))

for lr in learning_rates:
    model = Sequential([
        Dense(32, activation='relu', input_shape=(X.shape[1],)),
        Dense(16, activation='relu'),
        Dense(3, activation='softmax')
    ])
    model.compile(optimizer=Adam(learning_rate=lr),
                  loss='sparse_categorical_crossentropy',
                  metrics=['accuracy'])
    history = model.fit(X_train, y_train, epochs=30, verbose=0)
    _, acc = model.evaluate(X_test, y_test, verbose=0)
    print(f"Learning Rate: {lr:<6} -> Test Accuracy: {acc:.4f}")
    plt.plot(history.history['loss'], label=f"LR = {lr}")

plt.title("Effect of Learning Rate & Epochs on Training Loss")
plt.xlabel("Epochs")
plt.ylabel("Loss")
plt.legend()
plt.show()`
    },
    {
      id: "Q04",
      number: 4,
      title: "LSTM Time-Series Prediction",
      group: "sequence",
      groupLabel: "Sequence Models",
      problem:
        "Implement an LSTM model to predict future values using a sample time-series dataset.",
      tip: "Generates a clean sine-wave time series so no CSV file is needed.",
      code: String.raw`import numpy as np
import matplotlib.pyplot as plt
from tensorflow.keras import Sequential
from tensorflow.keras.layers import LSTM, Dense

# 1. Create sample time-series data (sine wave)
t = np.linspace(0, 50, 300)
series = np.sin(t)

# 2. Prepare sliding window sequences (window = 10 steps)
window = 10
X, y = [], []
for i in range(len(series) - window):
    X.append(series[i:i + window])
    y.append(series[i + window])

X = np.array(X).reshape(-1, window, 1)  # (samples, timesteps, features)
y = np.array(y)

split = int(0.8 * len(X))
X_train, X_test = X[:split], X[split:]
y_train, y_test = y[:split], y[split:]

# 3. Build & train LSTM model
model = Sequential([
    LSTM(32, input_shape=(window, 1)),
    Dense(1)
])
model.compile(optimizer='adam', loss='mse')
model.fit(X_train, y_train, epochs=20, batch_size=16, verbose=1)

# 4. Predict & visualize
y_pred = model.predict(X_test)
plt.plot(y_test, label="Actual")
plt.plot(y_pred, label="Predicted", linestyle="--")
plt.title("LSTM Time-Series Prediction")
plt.legend()
plt.show()`
    },
    {
      id: "Q05",
      number: 5,
      title: "RNN Classification",
      group: "sequence",
      groupLabel: "Sequence Models",
      problem:
        "Implement an RNN model for sequence classification using a sample dataset.",
      tip: "MEMORIZATION HACK: Q5 (SimpleRNN), Q6 (LSTM), and Q7 (GRU) are 99% identical! Only 1 word changes.",
      code: String.raw`from tensorflow.keras.datasets import imdb
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras import Sequential
from tensorflow.keras.layers import Embedding, SimpleRNN, Dense

# 1. Load & pad IMDB sequence dataset
vocab_size, max_len = 5000, 100
(X_train, y_train), (X_test, y_test) = imdb.load_data(num_words=vocab_size)
X_train = pad_sequences(X_train[:5000], maxlen=max_len)
y_train = y_train[:5000]
X_test = pad_sequences(X_test[:1000], maxlen=max_len)
y_test = y_test[:1000]

# 2. Build RNN Model
model = Sequential([
    Embedding(vocab_size, 32),
    SimpleRNN(32),
    Dense(1, activation='sigmoid')
])

# 3. Compile, Train & Evaluate
model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=5, batch_size=64, validation_split=0.2)

loss, acc = model.evaluate(X_test, y_test, verbose=0)
print(f"RNN Test Accuracy: {acc:.4f}")`
    },
    {
      id: "Q06",
      number: 6,
      title: "LSTM Classification",
      group: "sequence",
      groupLabel: "Sequence Models",
      problem:
        "Implement an LSTM model for sequence classification using a sample dataset.",
      tip: "Exact same code as Q5 — just replace SimpleRNN(32) with LSTM(32)!",
      code: String.raw`from tensorflow.keras.datasets import imdb
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras import Sequential
from tensorflow.keras.layers import Embedding, LSTM, Dense

# 1. Load & pad IMDB sequence dataset
vocab_size, max_len = 5000, 100
(X_train, y_train), (X_test, y_test) = imdb.load_data(num_words=vocab_size)
X_train = pad_sequences(X_train[:5000], maxlen=max_len)
y_train = y_train[:5000]
X_test = pad_sequences(X_test[:1000], maxlen=max_len)
y_test = y_test[:1000]

# 2. Build LSTM Model
model = Sequential([
    Embedding(vocab_size, 32),
    LSTM(32),
    Dense(1, activation='sigmoid')
])

# 3. Compile, Train & Evaluate
model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=5, batch_size=64, validation_split=0.2)

loss, acc = model.evaluate(X_test, y_test, verbose=0)
print(f"LSTM Test Accuracy: {acc:.4f}")`
    },
    {
      id: "Q07",
      number: 7,
      title: "GRU Classification",
      group: "sequence",
      groupLabel: "Sequence Models",
      problem:
        "Implement a GRU model for sequence classification using a sample dataset.",
      tip: "Exact same code as Q5 & Q6 — just replace LSTM(32) with GRU(32)!",
      code: String.raw`from tensorflow.keras.datasets import imdb
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras import Sequential
from tensorflow.keras.layers import Embedding, GRU, Dense

# 1. Load & pad IMDB sequence dataset
vocab_size, max_len = 5000, 100
(X_train, y_train), (X_test, y_test) = imdb.load_data(num_words=vocab_size)
X_train = pad_sequences(X_train[:5000], maxlen=max_len)
y_train = y_train[:5000]
X_test = pad_sequences(X_test[:1000], maxlen=max_len)
y_test = y_test[:1000]

# 2. Build GRU Model
model = Sequential([
    Embedding(vocab_size, 32),
    GRU(32),
    Dense(1, activation='sigmoid')
])

# 3. Compile, Train & Evaluate
model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=5, batch_size=64, validation_split=0.2)

loss, acc = model.evaluate(X_test, y_test, verbose=0)
print(f"GRU Test Accuracy: {acc:.4f}")`
    },
    {
      id: "Q08",
      number: 8,
      title: "CNN Image Classification (Tomato / Soybean Disease)",
      group: "keras-cnn",
      groupLabel: "Keras CNN",
      problem:
        "Implement a CNN model to classify images using a Tomato or Soybean disease dataset. Display Accuracy, Precision, Recall, F1-score, and Confusion Matrix.",
      tip: "Point data_dir to the Tomato or Soybean folder given in lab (subfolders = class names). Uses the universal metrics snippet!",
      code: String.raw`import numpy as np
import tensorflow as tf
from tensorflow.keras import Sequential, layers
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

# 1. Load Tomato / Soybean folder dataset
data_dir = "tomato_dataset"   # Change to your dataset folder path
img_size, batch_size = (128, 128), 32

train_ds = tf.keras.utils.image_dataset_from_directory(
    data_dir, validation_split=0.2, subset="training", seed=42,
    image_size=img_size, batch_size=batch_size
)
val_ds = tf.keras.utils.image_dataset_from_directory(
    data_dir, validation_split=0.2, subset="validation", seed=42,
    image_size=img_size, batch_size=batch_size, shuffle=False
)
num_classes = len(train_ds.class_names)

# 2. Build CNN Model
model = Sequential([
    layers.Rescaling(1./255, input_shape=(128, 128, 3)),
    layers.Conv2D(32, 3, activation='relu'),
    layers.MaxPooling2D(),
    layers.Conv2D(64, 3, activation='relu'),
    layers.MaxPooling2D(),
    layers.Flatten(),
    layers.Dense(64, activation='relu'),
    layers.Dense(num_classes, activation='softmax')
])

model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model.fit(train_ds, epochs=10, validation_data=val_ds)

# 3. Predictions & Metrics
y_true = np.concatenate([y.numpy() for _, y in val_ds])
y_pred = np.argmax(model.predict(val_ds), axis=1)

print("Accuracy :", accuracy_score(y_true, y_pred))
print("Precision:", precision_score(y_true, y_pred, average='weighted', zero_division=0))
print("Recall   :", recall_score(y_true, y_pred, average='weighted', zero_division=0))
print("F1-Score :", f1_score(y_true, y_pred, average='weighted', zero_division=0))
print("Confusion Matrix:\n", confusion_matrix(y_true, y_pred))`
    },
    {
      id: "Q09",
      number: 9,
      title: "AlexNet Image Classification (Pre-trained)",
      group: "pytorch-nlp-audio",
      groupLabel: "PyTorch, BERT & Audio",
      problem:
        "Implement a pre-trained AlexNet model for image classification. Display Accuracy, Precision, Recall, F1-score, and Confusion Matrix.",
      tip: "Pre-trained AlexNet comes built-in with PyTorch torchvision.models! Same PyTorch template works for Q14 (ViT) too.",
      code: String.raw`import torch
import torch.nn as nn
from torch.utils.data import DataLoader, Subset
from torchvision import datasets, transforms, models
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

device = "cuda" if torch.cuda.is_available() else "cpu"

# 1. Dataset & Transform (uses CIFAR-10; or use datasets.ImageFolder("folder_path", tfm))
tfm = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])
train_data = Subset(datasets.CIFAR10("./data", train=True, download=True, transform=tfm), range(500))
test_data  = Subset(datasets.CIFAR10("./data", train=False, download=True, transform=tfm), range(100))
train_loader = DataLoader(train_data, batch_size=32, shuffle=True)
test_loader  = DataLoader(test_data, batch_size=32)

# 2. Load Pre-trained AlexNet & freeze backbone
model = models.alexnet(weights='DEFAULT')
for param in model.features.parameters():
    param.requires_grad = False
model.classifier[6] = nn.Linear(4096, 10)   # 10 classes
model = model.to(device)

# 3. Train classifier head
opt = torch.optim.Adam(model.classifier.parameters(), lr=0.001)
loss_fn = nn.CrossEntropyLoss()
model.train()
for epoch in range(3):
    for X, y in train_loader:
        X, y = X.to(device), y.to(device)
        opt.zero_grad()
        loss_fn(model(X), y).backward()
        opt.step()

# 4. Evaluate Metrics
model.eval()
y_true, y_pred = [], []
with torch.no_grad():
    for X, y in test_loader:
        preds = model(X.to(device)).argmax(dim=1).cpu().numpy()
        y_pred.extend(preds)
        y_true.extend(y.numpy())

print("Accuracy :", accuracy_score(y_true, y_pred))
print("Precision:", precision_score(y_true, y_pred, average='weighted', zero_division=0))
print("Recall   :", recall_score(y_true, y_pred, average='weighted', zero_division=0))
print("F1-Score :", f1_score(y_true, y_pred, average='weighted', zero_division=0))
print("Confusion Matrix:\n", confusion_matrix(y_true, y_pred))`
    },
    {
      id: "Q10",
      number: 10,
      title: "VGG16 Image Classification (Pre-trained)",
      group: "keras-cnn",
      groupLabel: "Keras CNN",
      problem:
        "Implement a pre-trained VGG16 model for image classification. Display Accuracy, Precision, Recall, F1-score, and Confusion Matrix.",
      tip: "MEMORIZATION HACK: Q10 (VGG16), Q11 (ResNet50), and Q12 (EfficientNetB0) use the EXACT same Keras code — only the model name & preprocess_input import change!",
      code: String.raw`import numpy as np
import tensorflow as tf
from tensorflow.keras import Sequential, layers
from tensorflow.keras.datasets import cifar10
from tensorflow.keras.applications import VGG16
from tensorflow.keras.applications.vgg16 import preprocess_input
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

# 1. Load sample subset of CIFAR-10 (fast execution in lab!)
(X_train, y_train), (X_test, y_test) = cifar10.load_data()
X_train, y_train = preprocess_input(X_train[:800].astype("float32")), y_train[:800].flatten()
X_test,  y_test  = preprocess_input(X_test[:200].astype("float32")),  y_test[:200].flatten()

# 2. Load Pre-trained VGG16
base_model = VGG16(weights='imagenet', include_top=False, input_shape=(224, 224, 3))
base_model.trainable = False

model = Sequential([
    layers.Resizing(224, 224),
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.Dense(10, activation='softmax')
])

# 3. Compile & Train
model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=3, batch_size=32)

# 4. Evaluate Metrics
y_pred = np.argmax(model.predict(X_test), axis=1)
print("Accuracy :", accuracy_score(y_test, y_pred))
print("Precision:", precision_score(y_test, y_pred, average='weighted', zero_division=0))
print("Recall   :", recall_score(y_test, y_pred, average='weighted', zero_division=0))
print("F1-Score :", f1_score(y_test, y_pred, average='weighted', zero_division=0))
print("Confusion Matrix:\n", confusion_matrix(y_test, y_pred))`
    },
    {
      id: "Q11",
      number: 11,
      title: "ResNet50 Image Classification (Pre-trained)",
      group: "keras-cnn",
      groupLabel: "Keras CNN",
      problem:
        "Implement a pre-trained ResNet50 model for image classification. Display Accuracy, Precision, Recall, F1-score, and Confusion Matrix.",
      tip: "Identical to Q10 — just swap VGG16 / vgg16 with ResNet50 / resnet50!",
      code: String.raw`import numpy as np
import tensorflow as tf
from tensorflow.keras import Sequential, layers
from tensorflow.keras.datasets import cifar10
from tensorflow.keras.applications import ResNet50
from tensorflow.keras.applications.resnet50 import preprocess_input
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

# 1. Load sample subset of CIFAR-10
(X_train, y_train), (X_test, y_test) = cifar10.load_data()
X_train, y_train = preprocess_input(X_train[:800].astype("float32")), y_train[:800].flatten()
X_test,  y_test  = preprocess_input(X_test[:200].astype("float32")),  y_test[:200].flatten()

# 2. Load Pre-trained ResNet50
base_model = ResNet50(weights='imagenet', include_top=False, input_shape=(224, 224, 3))
base_model.trainable = False

model = Sequential([
    layers.Resizing(224, 224),
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.Dense(10, activation='softmax')
])

# 3. Compile & Train
model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=3, batch_size=32)

# 4. Evaluate Metrics
y_pred = np.argmax(model.predict(X_test), axis=1)
print("Accuracy :", accuracy_score(y_test, y_pred))
print("Precision:", precision_score(y_test, y_pred, average='weighted', zero_division=0))
print("Recall   :", recall_score(y_test, y_pred, average='weighted', zero_division=0))
print("F1-Score :", f1_score(y_test, y_pred, average='weighted', zero_division=0))
print("Confusion Matrix:\n", confusion_matrix(y_test, y_pred))`
    },
    {
      id: "Q12",
      number: 12,
      title: "EfficientNetB0 Image Classification (Pre-trained)",
      group: "keras-cnn",
      groupLabel: "Keras CNN",
      problem:
        "Implement a pre-trained EfficientNetB0 model for image classification. Display Accuracy, Precision, Recall, F1-score, and Confusion Matrix.",
      tip: "Identical to Q10 & Q11 — just swap ResNet50 / resnet50 with EfficientNetB0 / efficientnet!",
      code: String.raw`import numpy as np
import tensorflow as tf
from tensorflow.keras import Sequential, layers
from tensorflow.keras.datasets import cifar10
from tensorflow.keras.applications import EfficientNetB0
from tensorflow.keras.applications.efficientnet import preprocess_input
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

# 1. Load sample subset of CIFAR-10
(X_train, y_train), (X_test, y_test) = cifar10.load_data()
X_train, y_train = preprocess_input(X_train[:800].astype("float32")), y_train[:800].flatten()
X_test,  y_test  = preprocess_input(X_test[:200].astype("float32")),  y_test[:200].flatten()

# 2. Load Pre-trained EfficientNetB0
base_model = EfficientNetB0(weights='imagenet', include_top=False, input_shape=(224, 224, 3))
base_model.trainable = False

model = Sequential([
    layers.Resizing(224, 224),
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.Dense(10, activation='softmax')
])

# 3. Compile & Train
model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=3, batch_size=32)

# 4. Evaluate Metrics
y_pred = np.argmax(model.predict(X_test), axis=1)
print("Accuracy :", accuracy_score(y_test, y_pred))
print("Precision:", precision_score(y_test, y_pred, average='weighted', zero_division=0))
print("Recall   :", recall_score(y_test, y_pred, average='weighted', zero_division=0))
print("F1-Score :", f1_score(y_test, y_pred, average='weighted', zero_division=0))
print("Confusion Matrix:\n", confusion_matrix(y_test, y_pred))`
    },
    {
      id: "Q13",
      number: 13,
      title: "BERT Text Classification (Sentiment Analysis)",
      group: "pytorch-nlp-audio",
      groupLabel: "PyTorch, BERT & Audio",
      problem:
        "Implement a pre-trained BERT model for sentiment analysis using a sample text dataset.",
      tip: "Fine-tunes pre-trained bert-base-uncased on a sample sentiment dataset in ~25 lines using HuggingFace + PyTorch.",
      code: String.raw`import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification
from sklearn.metrics import accuracy_score

# 1. Sample Sentiment Dataset (1 = Positive, 0 = Negative)
texts = [
    "I loved this movie, fantastic acting!", "Amazing product, works great!",
    "Best experience ever, highly recommend.", "Super happy with the results!",
    "Terrible film, complete waste of time.", "Worst quality, broke immediately.",
    "Very disappointed and frustrating.", "Awful service, will never buy again."
]
labels = torch.tensor([1, 1, 1, 1, 0, 0, 0, 0])

# 2. Load Pre-trained BERT Tokenizer & Model
model_name = "bert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=2)

inputs = tokenizer(texts, padding=True, truncation=True, return_tensors="pt")

# 3. Fine-tune BERT for a few steps
optimizer = torch.optim.AdamW(model.parameters(), lr=5e-5)
model.train()
for epoch in range(5):
    optimizer.zero_grad()
    outputs = model(**inputs, labels=labels)
    outputs.loss.backward()
    optimizer.step()
    print(f"Epoch {epoch+1} | Loss: {outputs.loss.item():.4f}")

# 4. Evaluate & Test on new sentences
model.eval()
with torch.no_grad():
    preds = model(**inputs).logits.argmax(dim=1)
    print("Accuracy:", accuracy_score(labels, preds))

    test_inp = tokenizer(["The movie was awesome!", "Horrible and boring."],
                         padding=True, return_tensors="pt")
    test_pred = model(**test_inp).logits.argmax(dim=1).tolist()
    print("Predictions (1=Pos, 0=Neg):", test_pred)`
    },
    {
      id: "Q14",
      number: 14,
      title: "Vision Transformer (ViT) Classification",
      group: "pytorch-nlp-audio",
      groupLabel: "PyTorch, BERT & Audio",
      problem:
        "Implement a pre-trained Vision Transformer (ViT) model for image classification. Display Accuracy, Precision, Recall, F1-score, and Confusion Matrix.",
      tip: "Uses the EXACT same PyTorch template as Q9 (AlexNet) — just replace alexnet with vit_b_16!",
      code: String.raw`import torch
import torch.nn as nn
from torch.utils.data import DataLoader, Subset
from torchvision import datasets, transforms, models
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

device = "cuda" if torch.cuda.is_available() else "cpu"

# 1. Dataset & Transform
tfm = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])
train_data = Subset(datasets.CIFAR10("./data", train=True, download=True, transform=tfm), range(300))
test_data  = Subset(datasets.CIFAR10("./data", train=False, download=True, transform=tfm), range(100))
train_loader = DataLoader(train_data, batch_size=32, shuffle=True)
test_loader  = DataLoader(test_data, batch_size=32)

# 2. Load Pre-trained Vision Transformer (ViT-B/16) & freeze backbone
model = models.vit_b_16(weights='DEFAULT')
for param in model.parameters():
    param.requires_grad = False
model.heads.head = nn.Linear(model.heads.head.in_features, 10)  # 10 classes
model = model.to(device)

# 3. Train classification head
opt = torch.optim.Adam(model.heads.parameters(), lr=0.001)
loss_fn = nn.CrossEntropyLoss()
model.train()
for epoch in range(3):
    for X, y in train_loader:
        X, y = X.to(device), y.to(device)
        opt.zero_grad()
        loss_fn(model(X), y).backward()
        opt.step()

# 4. Evaluate Metrics
model.eval()
y_true, y_pred = [], []
with torch.no_grad():
    for X, y in test_loader:
        preds = model(X.to(device)).argmax(dim=1).cpu().numpy()
        y_pred.extend(preds)
        y_true.extend(y.numpy())

print("Accuracy :", accuracy_score(y_true, y_pred))
print("Precision:", precision_score(y_true, y_pred, average='weighted', zero_division=0))
print("Recall   :", recall_score(y_true, y_pred, average='weighted', zero_division=0))
print("F1-Score :", f1_score(y_true, y_pred, average='weighted', zero_division=0))
print("Confusion Matrix:\n", confusion_matrix(y_true, y_pred))`
    },
    {
      id: "Q15",
      number: 15,
      title: "Audio Classification",
      group: "pytorch-nlp-audio",
      groupLabel: "PyTorch, BERT & Audio",
      problem:
        "Implement a deep learning model for audio classification using a sample audio dataset.",
      tip: "Extracts Spectrogram features using built-in tf.signal.stft (no extra audio libraries needed!). For a folder of .wav files, use tf.keras.utils.audio_dataset_from_directory.",
      code: String.raw`import numpy as np
import tensorflow as tf
from sklearn.model_selection import train_test_split
from tensorflow.keras import Sequential
from tensorflow.keras.layers import Dense, Dropout

# 1. Create sample audio dataset (3 classes: Low, Mid, High pitch tones)
# (For .wav files: audio, _ = tf.audio.decode_wav(tf.io.read_file("clip.wav")))
sr = 16000
t = np.linspace(0, 1, sr, dtype=np.float32)
X, y = [], []

for label, freq in enumerate([220, 440, 880]):   # 3 audio classes
    for _ in range(100):
        wave = np.sin(2 * np.pi * freq * t) + 0.1 * np.random.randn(sr).astype(np.float32)
        spec = tf.abs(tf.signal.stft(wave, frame_length=255, frame_step=128))
        X.append(tf.reduce_mean(spec, axis=0).numpy())   # 129 spectral features
        y.append(label)

X, y = np.array(X), np.array(y)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 2. Build Deep Learning Audio Classifier
model = Sequential([
    Dense(64, activation='relu', input_shape=(X.shape[1],)),
    Dropout(0.2),
    Dense(32, activation='relu'),
    Dense(3, activation='softmax')
])

# 3. Compile, Train & Evaluate
model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=20, batch_size=16, verbose=1)

loss, acc = model.evaluate(X_test, y_test, verbose=0)
print(f"Audio Classification Test Accuracy: {acc:.4f}")`
    }
  ]
};
