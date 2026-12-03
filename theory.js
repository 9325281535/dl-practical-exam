window.EXAM_THEORY = {
  Q01: {
    overview:
      "Data preprocessing transforms raw datasets into clean, uniform numeric inputs that machine learning and deep learning models can learn from reliably. Raw features often have missing entries, duplicate rows, and vastly different numerical scales; handling these steps prevents biased gradients and data leakage during evaluation.",
    keyPoints: [
      "Missing Value Imputation: Filling NaN values with column means preserves dataset size without dropping valid rows.",
      "Deduplication: Removing duplicate samples prevents the model from memorizing repeated records or leaking identical rows across train and test sets.",
      "Z-Score Standardization: StandardScaler transforms each feature using z = (x - mean) / std so every feature has mean 0 and unit variance.",
      "Train-Test Split (80/20): Reserving 20% unseen data measures true generalization performance; random_state ensures reproducibility."
    ],
    viva: [
      {
        q: "Why do we standardize features before training neural networks?",
        a: "Features with larger magnitudes dominate distance calculations and gradients. Standardization puts all features on the same scale so gradient descent converges faster and more smoothly."
      },
      {
        q: "What is the difference between Normalization (Min-Max) and Standardization (Z-score)?",
        a: "Normalization scales values into a fixed range like [0, 1], while Standardization centers data at mean 0 with standard deviation 1 and handles outliers better."
      }
    ]
  },
  Q02: {
    overview:
      "A Multi-Layer Perceptron (MLP) is a feedforward artificial neural network made of an input layer, one or more dense hidden layers with non-linear activations, and an output layer. Each neuron computes a weighted sum plus bias followed by an activation function, allowing the network to learn non-linear decision boundaries.",
    keyPoints: [
      "Dense (Fully Connected) Layers: Every neuron connects to every neuron in the previous layer (y = activation(Wx + b)).",
      "ReLU Activation: f(x) = max(0, x) introduces non-linearity while avoiding vanishing gradients common in sigmoid/tanh.",
      "Softmax Output: Converts raw logits for 3 classes into a probability distribution summing to 1.0.",
      "Sparse Categorical Cross-Entropy: Computes cross-entropy directly from integer class labels (0, 1, 2) without needing one-hot encoding."
    ],
    viva: [
      {
        q: "Why use sparse_categorical_crossentropy instead of categorical_crossentropy?",
        a: "Use sparse_categorical_crossentropy when labels are single integers (0, 1, 2), and categorical_crossentropy when labels are one-hot vectors ([1,0,0])."
      },
      {
        q: "Why is a non-linear activation like ReLU needed in hidden layers?",
        a: "Without non-linear activations, stacked Dense layers collapse mathematically into a single linear transformation and cannot solve non-linearly separable problems."
      }
    ]
  },
  Q03: {
    overview:
      "Neural networks learn through two alternating passes: Forward Propagation computes predictions and loss, while Backpropagation applies the chain rule of calculus from output to input to find each weight's gradient. An optimizer like Adam then updates weights using the learning rate step size.",
    keyPoints: [
      "Forward Pass: Inputs flow through Dense layers to produce class probabilities and compute scalar loss.",
      "Backpropagation: Computes gradients dL/dW for every layer backward using the chain rule.",
      "Learning Rate (lr): Controls update step size in w_new = w_old - lr * gradient.",
      "LR & Epoch Trade-off: Too high LR (e.g., 0.1) causes noisy oscillation or divergence; too low LR (0.001) converges slowly; balanced LR (0.01) drops loss smoothly across epochs."
    ],
    viva: [
      {
        q: "What happens if the learning rate is too large or too small?",
        a: "If too large, weight updates overshoot the minimum and loss fluctuates or diverges. If too small, training becomes very slow and may stall before reaching optimal accuracy."
      },
      {
        q: "What is an epoch vs a batch?",
        a: "One epoch is one complete pass over the entire training dataset; a batch is the subset of samples processed before a single weight update."
      }
    ]
  },
  Q04: {
    overview:
      "Time-series forecasting predicts future continuous values from past sequential observations. A Long Short-Term Memory (LSTM) network is a recurrent architecture designed to capture temporal patterns across sliding windows without losing earlier context due to vanishing gradients.",
    keyPoints: [
      "Sliding Window Framing: Converts a 1D series into supervised (X, y) pairs where the last 10 time steps predict step 11.",
      "3D Tensor Input Shape: Keras LSTMs require shape (samples, timesteps, features), here (-1, 10, 1).",
      "LSTM Gates & Cell State: Forget, Input, and Output gates regulate what past information is retained, updated, or exposed.",
      "Regression Output: A single Dense(1) linear neuron outputs continuous values trained with Mean Squared Error (MSE) loss."
    ],
    viva: [
      {
        q: "Why do we split time-series data sequentially instead of randomly shuffling?",
        a: "Time-series observations have temporal order; shuffling would leak future values into training and give an unrealistic evaluation."
      },
      {
        q: "Why is MSE used as the loss function here?",
        a: "Predicting continuous numerical values (like sine-wave amplitude) is a regression task, where Mean Squared Error penalizes large prediction errors."
      }
    ]
  },
  Q05: {
    overview:
      "Recurrent Neural Networks (RNNs) process sequential data such as text one token at a time while maintaining a hidden state vector that carries context from previous tokens. Combined with word embeddings, an RNN summarizes a variable-length review into a final representation for binary sentiment classification.",
    keyPoints: [
      "Embedding Layer: Maps discrete integer word indices (0–4999) into dense 32-dimensional semantic vectors.",
      "Sequence Padding: pad_sequences fixes all reviews to length 100 so they can be batched into uniform tensors.",
      "SimpleRNN Recurrence: Updates hidden state via h_t = tanh(W_x * x_t + W_h * h_{t-1} + b), sharing weights across all time steps.",
      "Binary Classification Head: Dense(1, activation='sigmoid') outputs sentiment probability paired with binary_crossentropy loss."
    ],
    viva: [
      {
        q: "What is the main limitation of SimpleRNN?",
        a: "SimpleRNN suffers from vanishing and exploding gradients over long sequences, making it hard to remember words that appeared many steps earlier."
      },
      {
        q: "Why do we use pad_sequences before feeding text into the network?",
        a: "Movie reviews have different word counts, while neural network batches require every sequence in a tensor to have the same fixed length."
      }
    ]
  },
  Q06: {
    overview:
      "LSTM (Long Short-Term Memory) improves upon SimpleRNN by introducing an explicit cell state highway alongside three learned gates. This architecture lets the network preserve important sentiment cues from early in a sentence all the way to the final classification step.",
    keyPoints: [
      "Cell State Highway: Carries long-term memory across time steps with minimal multiplicative decay.",
      "Three Gates: Forget gate discards irrelevant context, Input gate stores new information, and Output gate exposes relevant state.",
      "Solves Vanishing Gradients: Additive cell-state updates allow gradients to flow cleanly across longer IMDB reviews.",
      "Drop-in Replacement: Keeps the exact same Embedding, padding, Sigmoid, and binary_crossentropy pipeline as SimpleRNN."
    ],
    viva: [
      {
        q: "How does LSTM overcome the vanishing gradient problem of SimpleRNN?",
        a: "Its cell state uses additive gate-controlled updates rather than repeated tanh matrix multiplications, letting error gradients flow over long sequences."
      },
      {
        q: "What are the three gates in an LSTM cell?",
        a: "The Forget gate, Input gate, and Output gate."
      }
    ]
  },
  Q07: {
    overview:
      "Gated Recurrent Unit (GRU) is a streamlined gated RNN variant that merges the cell state and hidden state into one vector and uses only two gates instead of three. It achieves accuracy comparable to LSTM while requiring fewer parameters and less training time.",
    keyPoints: [
      "Two-Gate Design: Uses an Update gate (how much past info to keep) and a Reset gate (how much past info to forget).",
      "No Separate Cell State: Simplifies memory management compared to LSTM's dual c_t and h_t states.",
      "Parameter Efficiency: Roughly 25% fewer weights per unit than LSTM, making it faster on smaller or medium datasets.",
      "Identical Interface: Directly swaps into Sequential([Embedding, GRU(32), Dense(1, 'sigmoid')])."
    ],
    viva: [
      {
        q: "What is the main difference between LSTM and GRU?",
        a: "LSTM has 3 gates (forget, input, output) and separate cell/hidden states, whereas GRU has 2 gates (update, reset) and a single hidden state."
      },
      {
        q: "When would you choose GRU over LSTM?",
        a: "When you want faster training and fewer parameters on smaller datasets while retaining gated long-term memory."
      }
    ]
  },
  Q08: {
    overview:
      "Convolutional Neural Networks (CNNs) are specialized for grid-like visual data. By sliding learnable 2D filters over plant leaf images, early layers capture edges and color spots while deeper layers detect disease textures, followed by pooling and dense layers for multi-class classification.",
    keyPoints: [
      "Pixel Rescaling (1./255): Normalizes raw uint8 pixels [0, 255] into [0, 1] floats for stable training.",
      "Conv2D Layers: Apply local 3x3 kernels with weight sharing to extract translation-equivariant spatial feature maps.",
      "MaxPooling2D: Downsamples feature maps by 2x, reducing computation and adding slight spatial invariance.",
      "Evaluation Metrics: Precision (correctness of positives), Recall (coverage of actual positives), F1-Score (harmonic mean), and Confusion Matrix."
    ],
    viva: [
      {
        q: "Why use CNNs instead of a plain MLP for image classification?",
        a: "CNNs preserve 2D spatial structure and share filter weights across the image, requiring far fewer parameters than flattening raw pixels into Dense layers."
      },
      {
        q: "Why set shuffle=False on the validation dataset when computing a Confusion Matrix?",
        a: "If val_ds were shuffled on each iteration, the true label order (y_true) would not match model.predict(val_ds) predictions (y_pred)."
      }
    ]
  },
  Q09: {
    overview:
      "AlexNet is a landmark 8-layer CNN architecture (5 convolutional + 3 fully connected layers) that popularized ReLU activations, overlapping max pooling, and GPU training on ImageNet. Using Transfer Learning, we freeze its pretrained convolutional backbone and retrain only the final linear layer for 10 CIFAR-10 classes.",
    keyPoints: [
      "Transfer Learning: Reuses generic visual features (edges, shapes, textures) learned from 1.2M ImageNet images.",
      "Freezing Backbone: Setting param.requires_grad = False skips gradient updates for feature layers, drastically speeding up training.",
      "Classifier Head Replacement: Replaces the 1000-class ImageNet output layer (4096 -> 1000) with nn.Linear(4096, 10).",
      "ImageNet Preprocessing: Resizes images to 224x224 and normalizes RGB channels with ImageNet mean and standard deviation."
    ],
    viva: [
      {
        q: "What is Transfer Learning and why freeze the backbone?",
        a: "Transfer Learning adapts a model trained on a large dataset (ImageNet) to a smaller target task. Freezing prevents overwriting useful pretrained filters and saves compute."
      },
      {
        q: "Why call model.eval() and torch.no_grad() during testing?",
        a: "model.eval() switches Dropout and BatchNorm to inference mode, and torch.no_grad() disables gradient tracking to save memory and speed up evaluation."
      }
    ]
  },
  Q10: {
    overview:
      "VGG16 is a deep 16-layer CNN known for its uniform architecture built exclusively from stacked 3x3 convolution filters and 2x2 max pooling layers. Replacing its heavy fully connected top with GlobalAveragePooling2D keeps the parameter count small for fast transfer learning.",
    keyPoints: [
      "Stacked 3x3 Filters: Two consecutive 3x3 convolutions have the same 5x5 receptive field with fewer parameters and extra ReLU non-linearity.",
      "include_top=False: Loads only the convolutional feature extractor and discards VGG16's original 1000-class Dense head.",
      "GlobalAveragePooling2D: Averages each feature map into a single number, avoiding millions of parameters from Flatten + Dense.",
      "Model-Specific preprocess_input: Applies VGG16's exact channel ordering and mean subtraction expected by ImageNet weights."
    ],
    viva: [
      {
        q: "Why does VGG16 use small 3x3 filters instead of larger 5x5 or 7x7 filters?",
        a: "Stacking multiple 3x3 layers achieves the same receptive field with fewer weights and adds more non-linear ReLU layers."
      },
      {
        q: "What does GlobalAveragePooling2D() do?",
        a: "It computes the spatial average of each 2D feature map, converting (H, W, C) tensors directly into a compact (C,) vector without trainable weights."
      }
    ]
  },
  Q11: {
    overview:
      "ResNet50 (Residual Network, 50 layers) introduced residual skip connections to solve the degradation problem where deeper plain CNNs suffer higher training error. By letting layers learn a residual mapping F(x) added back to the input x, gradients flow unimpeded during backpropagation.",
    keyPoints: [
      "Residual Skip Connections: Computes H(x) = F(x) + x, creating a direct gradient highway across bottleneck blocks.",
      "Solves Degradation & Vanishing Gradients: Enables training 50+ layers stably without accuracy saturating or dropping.",
      "Bottleneck Blocks: Uses 1x1 -> 3x3 -> 1x1 convolutions to reduce and restore channel dimensions efficiently.",
      "Transfer Learning Workflow: Freezes ImageNet weights (base_model.trainable = False) and trains only the 10-class softmax head."
    ],
    viva: [
      {
        q: "What problem do ResNet skip connections solve?",
        a: "They solve vanishing gradients and the degradation problem in very deep networks by allowing gradients to flow directly through identity shortcuts."
      },
      {
        q: "How is ResNet50 transfer learning code different from VGG16 in Keras?",
        a: "Only the model import (ResNet50) and its matching preprocess_input module change; the rest of the pipeline is identical."
      }
    ]
  },
  Q12: {
    overview:
      "EfficientNetB0 achieves strong accuracy with significantly fewer parameters and FLOPs by using Compound Scaling and Mobile Inverted Bottleneck (MBConv) blocks with Squeeze-and-Excitation attention. Instead of scaling only depth or width arbitrarily, it balances all three network dimensions together.",
    keyPoints: [
      "Compound Scaling: Uses a compound coefficient to uniformly scale network depth, channel width, and image resolution.",
      "MBConv Blocks: Uses depthwise separable convolutions to drastically cut compute compared to standard convolutions.",
      "Squeeze-and-Excitation: Reweights channel importance dynamically so the network focuses on informative features.",
      "Lightweight Transfer Learning: Achieves competitive CIFAR-10 results quickly with only ~5.3M frozen backbone parameters."
    ],
    viva: [
      {
        q: "What is Compound Scaling in EfficientNet?",
        a: "A principled method that scales network depth, width, and input resolution together in fixed ratios rather than scaling only one dimension."
      },
      {
        q: "Why is EfficientNetB0 more parameter-efficient than VGG16?",
        a: "It uses depthwise separable MBConv blocks and compound scaling instead of heavy stacked standard convolutions."
      }
    ]
  },
  Q13: {
    overview:
      "BERT (Bidirectional Encoder Representations from Transformers) is a Transformer-encoder language model pre-trained on massive text corpora using Masked Language Modeling. Unlike left-to-right models, BERT uses Self-Attention to read context from both left and right simultaneously, making it ideal for sentiment classification.",
    keyPoints: [
      "Bidirectional Self-Attention: Every word attends to all other words in the sentence at once to resolve contextual meaning.",
      "Subword Tokenization: AutoTokenizer splits words into WordPiece tokens, adds [CLS] / [SEP], and outputs input_ids + attention_mask.",
      "Sequence Classification Head: AutoModelForSequenceClassification attaches a linear classifier on top of the [CLS] representation.",
      "Fine-Tuning Best Practices: Uses AdamW (decoupled weight decay) with a small learning rate (5e-5) so pre-trained knowledge is preserved."
    ],
    viva: [
      {
        q: "Why does BERT use a very small learning rate like 5e-5 during fine-tuning?",
        a: "BERT's weights are already well-tuned from pre-training; a large learning rate would cause catastrophic forgetting of its language representations."
      },
      {
        q: "What does 'bidirectional' mean in BERT?",
        a: "Each token's representation is computed using self-attention over tokens both before and after it in the sentence simultaneously."
      }
    ]
  },
  Q14: {
    overview:
      "Vision Transformer (ViT-B/16) applies the pure Transformer encoder architecture—originally built for NLP—directly to images without convolutions. It splits each image into a sequence of fixed 16x16 patches, embeds them with positional encodings, and models global relationships via Multi-Head Self-Attention.",
    keyPoints: [
      "Patchify & Linear Projection: Divides a 224x224 image into 196 non-overlapping 16x16 patches treated like word tokens.",
      "Positional Embeddings & [CLS] Token: Adds 2D position info to each patch and prepends a learnable [CLS] token for classification.",
      "Global Self-Attention: Captures long-range dependencies across the whole image in every layer, unlike local CNN receptive fields.",
      "Head Replacement in PyTorch: Freezes transformer encoder blocks and replaces model.heads.head for 10 output classes."
    ],
    viva: [
      {
        q: "How does ViT convert an image into Transformer tokens?",
        a: "It splits the image into fixed-size 16x16 patches, flattens each patch, and linearly projects them into embedding vectors with positional embeddings added."
      },
      {
        q: "What is the key architectural difference between CNNs and ViT?",
        a: "CNNs use local sliding convolutional kernels with built-in spatial inductive bias, while ViT uses global self-attention across all image patches."
      }
    ]
  },
  Q15: {
    overview:
      "Audio signals are 1D time-domain pressure waveforms whose frequency content reveals pitch and timbre. By applying the Short-Time Fourier Transform (STFT), raw waveforms are converted into time-frequency spectrograms so a deep neural network can classify Low, Mid, and High pitch tones cleanly.",
    keyPoints: [
      "Sampling Rate (16 kHz): Captures 16,000 amplitude samples per second—enough to represent frequencies up to 8 kHz (Nyquist theorem).",
      "STFT Spectrogram: Breaks the waveform into overlapping 255-sample frames (step 128) and applies FFT to reveal frequency magnitudes over time.",
      "Spectral Feature Vector: Taking the magnitude (tf.abs) and averaging across time yields 129 frequency-bin features per clip.",
      "Dropout Regularization: Dropout(0.2) randomly zeroes 20% of hidden units during training to prevent overfitting to noise."
    ],
    viva: [
      {
        q: "Why convert audio waveforms into STFT spectrograms before classification?",
        a: "Raw waveforms fluctuate rapidly over time; STFT reveals the frequency spectrum over short windows, making pitch and sound patterns easy for networks to separate."
      },
      {
        q: "Why do we take tf.abs() on the STFT output?",
        a: "STFT returns complex numbers containing magnitude and phase; tf.abs() extracts the real-valued magnitude spectrum."
      }
    ]
  }
};
