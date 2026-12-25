export const tracks = {
  "foundations": {
    "label": "Neural networks & PyTorch",
    "hours": 4
  },
  "transformer": {
    "label": "Transformers & AR",
    "hours": 8
  },
  "training": {
    "label": "Training & alignment",
    "hours": 4
  },
  "models": {
    "label": "Vision & diffusion",
    "hours": 4
  },
  "inference": {
    "label": "Reasoning & inference",
    "hours": 4
  },
  "agents": {
    "label": "LLM agents",
    "hours": 8
  }
};

export const resources = [
  { id: 'pytorch', title: 'Learn the Basics', author: 'PyTorch', kind: 'Tutorial', topic: 'Foundations', url: 'https://docs.pytorch.org/tutorials/beginner/basics/intro.html', note: 'Tensors, gradients, and a complete training loop.' },
  { id: 'attention', title: 'Attention Is All You Need', author: 'Vaswani et al. · 2017', kind: 'Paper', topic: 'Transformers', url: 'https://arxiv.org/abs/1706.03762', note: 'Read the attention equation and architecture diagram first.' },
  { id: 'induction-heads', title: 'In-context Learning and Induction Heads', author: 'Olsson et al. · 2022', kind: 'Paper', topic: 'Transformers', url: 'https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html#definition-of-induction-heads', note: 'Required for Lesson 7. Read “Induction Heads” under “Key Concepts” and trace how the head predicts a repeated continuation.' },
  { id: 'transformer-circuits', title: 'A Mathematical Framework for Transformer Circuits', author: 'Elhage et al. · 2021', kind: 'Paper', topic: 'Transformers', url: 'https://transformer-circuits.pub/2021/framework/index.html#induction-heads', note: 'Required for Lesson 7. Read “Induction Heads” and trace how a previous-token head helps a second head find the token to copy.' },
  { id: 'weight-space', title: 'Sparks of Weight-Space Programming', author: 'Takehi et al. · 2026', kind: 'Research article', topic: 'Transformers', url: 'https://rikiyat.github.io/blog/weight-space-programming/', note: 'Required for Lesson 7. Read Experiment 3 and reproduce the Python-model row of Figure 1 for preparation exercise B.' },
  { id: 'vit', title: 'An Image is Worth 16×16 Words', author: 'Dosovitskiy et al. · 2020', kind: 'Paper', topic: 'Vision', url: 'https://arxiv.org/abs/2010.11929', note: 'Follow an image from patches to a classification output.' },
  { id: 'dino', title: 'DINOv2', author: 'Oquab et al. · 2023', kind: 'Paper', topic: 'Vision', url: 'https://arxiv.org/abs/2304.07193', note: 'Explore how pretrained visual features transfer to new tasks.' },
  { id: 'clip', title: 'Learning Transferable Visual Models', author: 'Radford et al. · 2021', kind: 'Paper', topic: 'Multimodal', url: 'https://arxiv.org/abs/2103.00020', note: 'Study image–text matching and zero-shot classification.' },
  { id: 'diffusion', title: 'Denoising Diffusion Probabilistic Models', author: 'Ho et al. · 2020', kind: 'Paper', topic: 'Generation', url: 'https://arxiv.org/abs/2006.11239', note: 'Focus on the training target and iterative sampling process.' },
  { id: 'dit', title: 'Scalable Diffusion Models with Transformers', author: 'Peebles & Xie · 2022', kind: 'Paper', topic: 'Generation', url: 'https://arxiv.org/abs/2212.09748', note: 'Connect the Transformer block to image denoising.' },
  { id: 'llava', title: 'Visual Instruction Tuning', author: 'Liu et al. · 2023', kind: 'Paper', topic: 'Multimodal', url: 'https://arxiv.org/abs/2304.08485', note: 'Trace the connection between a visual encoder and an LLM.' },
  { id: 'react', title: 'ReAct', author: 'Yao et al. · 2022', kind: 'Paper', topic: 'Agents', url: 'https://arxiv.org/abs/2210.03629', note: 'Follow the interaction between model decisions and external actions.' },
  { id: 'effective-agents', title: 'Building Effective Agents', author: 'Anthropic · 2024', kind: 'Guide', topic: 'Agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', note: 'Compare predefined workflows with dynamic tool selection.' },
  { id: 'hf-agents', title: 'AI Agents Course', author: 'Hugging Face', kind: 'Tutorial', topic: 'Agents', url: 'https://huggingface.co/learn/agents-course/unit0/introduction', note: 'Selected exercises on tools, observations, and agent construction.' },
  { id: 'hf-llm', title: 'LLM Course', author: 'Hugging Face', kind: 'Tutorial', topic: 'Language', url: 'https://huggingface.co/learn/llm-course/chapter1/1', note: 'Selected chapters on tokenization and model adaptation.' },
  { id: "gpt3", title: "Language Models are Few-Shot Learners", author: "Brown et al. · 2020", kind: "Paper", topic: "Language", url: "https://arxiv.org/abs/2005.14165", note: "Compare zero-shot and few-shot prompts for an autoregressive model." },
  { id: "compute", title: "Training Compute-Optimal Large Language Models", author: "Hoffmann et al. · 2022", kind: "Paper", topic: "Training", url: "https://arxiv.org/abs/2203.15556", note: "Read one fixed-compute curve and identify the trade-off between model size and training tokens." },
  { id: "instructgpt", title: "Training language models to follow instructions with human feedback", author: "Ouyang et al. · 2022", kind: "Paper", topic: "Alignment", url: "https://arxiv.org/abs/2203.02155", note: "Use Figure 2 to separate demonstrations, human preferences and reinforcement learning." },
  { id: "dpo", title: "Direct Preference Optimization", author: "Rafailov et al. · 2023", kind: "Paper", topic: "Alignment", url: "https://arxiv.org/abs/2305.18290", note: "Compare the use of response pairs with a pipeline that trains a separate reward model." },
  { id: "r1", title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning", author: "DeepSeek-AI · 2025", kind: "Paper", topic: "Reasoning", url: "https://arxiv.org/abs/2501.12948", note: "Look for examples of tasks with verifiable rewards. Distinguish training from evaluation." },
  { id: "test-compute", title: "Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters", author: "Snell et al. · 2024", kind: "Paper", topic: "Reasoning", url: "https://arxiv.org/abs/2408.03314", note: "Compare extra attempts and answer verification under a fixed inference budget." },
  { id: "kv", title: "Efficient Memory Management for Large Language Model Serving with PagedAttention", author: "Kwon et al. · 2023", kind: "Paper", topic: "Inference", url: "https://arxiv.org/abs/2309.06180", note: "Trace how the key–value cache grows during decoding." },
  { id: "rag", title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", author: "Lewis et al. · 2020", kind: "Paper", topic: "Agents", url: "https://arxiv.org/abs/2005.11401", note: "Follow a question from retrieval to an answer conditioned on retrieved passages." },
];

export const preparations = [
  {
    "id": "A",
    "title": "Foundations and attention",
    "lessons": [
      1,
      2,
      3,
      4
    ],
    "deliverable": "A training-loop check, tensor-shape annotations, hand-calculated attention and tests for causal masking.",
    "projectUse": "Model reasoning, component checks, and evaluation discipline."
  },
  {
    "id": "B",
    "title": "One block, text and images",
    "lessons": [
      5,
      6,
      7,
      8,
      9
    ],
    "deliverable": "Use the same block for next-token prediction and image classification. Compare the targets and masks. Include the Lesson 7 weight-space result and explain what changes during pre-training, post-training and prompting.",
    "projectUse": "Architecture explanations and informed choices about model inputs and context."
  },
  {
    "id": "C",
    "title": "Visual evidence and inference",
    "lessons": [
      10,
      11,
      12
    ],
    "deliverable": "A short AR and diffusion comparison, image–text retrieval results and a visual question-answering check. Compare accuracy, latency and token costs on the same examples.",
    "projectUse": "Choose evidence tools and select an inference budget based on observed errors."
  },
  {
    "id": "D",
    "title": "Build and evaluate an agent",
    "lessons": [
      13,
      14,
      15,
      16
    ],
    "deliverable": "A two-tool controller, source-linked observations, stop rules, success and failure traces and a baseline comparison.",
    "projectUse": "A controller and evaluation harness ready for application-specific integration."
  }
];

export const lessons = [
  {
    "id": 1,
    "track": "foundations",
    "title": "How a neural network learns",
    "description": "Follow one prediction from loss to gradient to parameter update. Use held-out data to spot overfitting.",
    "concept": "A model learns by updating parameters to reduce a loss on training examples. Evaluate the result on separate data.",
    "objectives": [
      "Identify inputs, targets, and trainable parameters.",
      "Explain one gradient update and why held-out data matters."
    ],
    "practice": "Modify a supplied small model and compare training and validation curves on a laptop.",
    "evidence": "An annotated learning curve and an explanation of one failed training run.",
    "reads": [
      "pytorch"
    ],
    "preparation": "A",
    "projectUse": "Separate development cases from evaluation cases when defining the project baseline.",
    "buildsOn": []
  },
  {
    "id": 2,
    "title": "Tensors and training with PyTorch",
    "track": "foundations",
    "description": "Trace a batch through a PyTorch training loop. Track tensor shapes and see how autograd computes gradients.",
    "concept": "PyTorch records operations so gradients can be computed automatically. A training loop updates parameters; an evaluation loop measures predictions without updating them.",
    "objectives": [
      "Trace tensor shapes through a small network.",
      "Complete a training loop using automatic differentiation and separate evaluation data."
    ],
    "practice": "Complete a supplied CPU training loop. Inspect gradients and correct a deliberately introduced shape error.",
    "evidence": "A working loop, a tensor-shape trace, and an explanation of training versus evaluation.",
    "preparation": "A",
    "reads": [
      "pytorch"
    ],
    "projectUse": "Write small component checks and distinguish model inference from model training.",
    "buildsOn": [
      1
    ]
  },
  {
    "id": 3,
    "track": "transformer",
    "title": "Tokens, patches and self-attention",
    "description": "Turn words and image patches into vectors, add position information and use queries, keys and values to mix information across positions.",
    "concept": "Each token or image patch becomes a vector. Add a position signal to distinguish different orders. Compute scaled query–key scores and use softmax to form a weighted sum of values.",
    "objectives": [
      "Calculate the sequence length for two image patch sizes.",
      "Work out one row of scaled dot-product attention by hand."
    ],
    "practice": "Tokenize a short sentence, split an image into patches and check one attention row in Python.",
    "evidence": "An annotated shape diagram and a hand calculation that agrees with the program.",
    "reads": [
      "attention",
      "vit",
      "hf-llm"
    ],
    "preparation": "A",
    "projectUse": "Estimate how many text tokens and image patches a request needs.",
    "guide": "transformer-fundamentals",
    "buildsOn": [
      2
    ]
  },
  {
    "id": 4,
    "track": "transformer",
    "title": "Build a Transformer block",
    "description": "Trace a causal mask, multiple attention heads, residual connections, normalization and a feed-forward layer through one block.",
    "concept": "Each head mixes information across allowed positions. A feed-forward network transforms each position separately. Residual paths keep the input available to later layers. A causal mask blocks attention to future positions.",
    "objectives": [
      "Trace the shapes through head splitting and concatenation.",
      "Explain and test why later tokens cannot change earlier outputs under a causal mask."
    ],
    "practice": "Complete a small PyTorch block. Replace the last token and compare earlier outputs with the mask on and off.",
    "evidence": "The two attention matrices, a shape trace and a test for future-token leakage.",
    "reads": [
      "attention",
      "pytorch"
    ],
    "preparation": "A",
    "projectUse": "Reuse the tested block for language and vision. Keep the visibility test as a regression check.",
    "guide": "transformer-fundamentals",
    "buildsOn": [
      3
    ]
  },
  {
    "id": 5,
    "track": "transformer",
    "title": "Autoregressive (AR) models",
    "description": "Factor a sequence into next-token probabilities. Train on shifted targets with a causal mask, then generate one token at a time.",
    "concept": "For three tokens A, B and C, the joint probability is P(A) × P(B | A) × P(C | A, B). During training the correct prefixes are available in parallel. During sampling the model feeds each generated token back into the next prediction.",
    "objectives": [
      "Construct shifted inputs and targets, including the end token.",
      "Compute sequence probability and explain next-token cross-entropy.",
      "Distinguish greedy decoding from temperature sampling."
    ],
    "practice": "Score a three-token sequence by hand. Add a vocabulary head to the block and compare two decoding settings on the same prefix.",
    "evidence": "One probability calculation, the target shift and two continuations from a tiny language model.",
    "reads": [
      "gpt3",
      "attention"
    ],
    "preparation": "B",
    "projectUse": "Choose a decoding policy and an output limit for tool arguments.",
    "guide": "autoregression-and-diffusion",
    "buildsOn": [
      4
    ],
    "guideSection": "autoregression"
  },
  {
    "id": 6,
    "track": "training",
    "title": "Pre-training and scaling laws",
    "description": "Follow text from cleaning and deduplication to next-token training. Compare model size and training tokens at a fixed compute budget.",
    "concept": "Pre-training turns unlabeled sequences into targets by shifting the tokens. A scaling law is an empirical relationship measured over a range of runs. Under a fixed compute budget, increasing parameter count can leave fewer tokens to train on.",
    "objectives": [
      "Separate training and validation examples before checking loss.",
      "Read a fixed-compute curve and explain the trade-off between parameter count and token count."
    ],
    "practice": "Find a duplicate across two data splits. Use a published curve to choose between two training runs with comparable compute.",
    "evidence": "A marked validation example and a short justification based on the curve, including one limit of extrapolation.",
    "reads": [
      "compute",
      "gpt3"
    ],
    "preparation": "B",
    "projectUse": "Check for overlap between development and evaluation data before comparing model sizes.",
    "buildsOn": [
      5
    ]
  },
  {
    "id": 7,
    "track": "transformer",
    "title": "In-context learning and induction heads",
    "description": "Keep the pretrained weights fixed and change the prompt. Trace why “z m r … z” can favor m while “z k r … z” can favor k.",
    "concept": "In a simple induction circuit a previous-token head leaves information about the earlier z at its successor. A later head attends to that successor and can promote it as the next token. This explains one copying pattern, not every form of in-context learning.",
    "objectives": [
      "Distinguish changing a prompt from updating weights.",
      "Trace the earlier successor and design a control without a repeated prefix."
    ],
    "practice": "Compare the two prompts. For exercise B, reproduce the Python-model row of Figure 1 in the weight-space study.",
    "evidence": "Compare the candidate heads predicted from weights with the authors’ measured copying scores. Explain one mismatch or agreement.",
    "reads": [
      "induction-heads",
      "transformer-circuits",
      "weight-space",
      "gpt3"
    ],
    "preparation": "B",
    "projectUse": "Test whether demonstrations change tool choices while the model stays fixed.",
    "guide": "transformer-fundamentals",
    "buildsOn": [
      5,
      6
    ]
  },
  {
    "id": 8,
    "track": "training",
    "title": "Post-training and alignment",
    "description": "Compare supervised fine-tuning (SFT) on demonstrations with learning from preference pairs. Follow one request from a base model to an instruction-tuned assistant.",
    "concept": "SFT fits example responses. A common reinforcement learning from human feedback (RLHF) pipeline learns a reward model from rankings and optimizes a policy. Direct preference optimization (DPO) instead trains from preferred and rejected responses relative to a reference model.",
    "objectives": [
      "Identify which parts of an example are the instruction and the target.",
      "Separate instruction following, factual accuracy and user preference."
    ],
    "practice": "Write one demonstration and one preference pair. Score two responses separately for format and factual correctness.",
    "evidence": "A labeled example pair and a case where an answer follows the requested format but gives an incorrect result.",
    "reads": [
      "instructgpt",
      "dpo"
    ],
    "preparation": "B",
    "projectUse": "Check structured tool arguments in code even when a model follows the requested format.",
    "buildsOn": [
      6,
      7
    ]
  },
  {
    "id": 9,
    "track": "models",
    "title": "Vision Transformers and CLIP",
    "description": "Use image patches for classification, then match images and captions with CLIP. Compare ranking a caption with generating an answer about the image.",
    "concept": "A ViT can pool patch representations to predict a class. CLIP aligns image and text encoders by increasing agreement for matched pairs relative to other pairs. Similarity can rank captions or images.",
    "objectives": [
      "Compare input shapes, masks and output heads for a language model and a ViT.",
      "Explain why a high similarity score can still yield a wrong match.",
      "Distinguish a retrieval score from a generated answer to an image question."
    ],
    "practice": "Add a classifier to the shared block. Rank captions using supplied embeddings and inspect a hard negative.",
    "evidence": "A small image classification run and a comparison with the autoregressive model. Keep the retrieval results for exercise C.",
    "reads": [
      "vit",
      "clip",
      "dino",
      "llava"
    ],
    "preparation": "B",
    "projectUse": "Choose an image encoder and inspect what the top retrieved match actually supports.",
    "guide": "transformer-fundamentals",
    "buildsOn": [
      3,
      4,
      6
    ]
  },
  {
    "id": 10,
    "track": "models",
    "title": "Diffusion models and DiT",
    "description": "Add Gaussian noise at a chosen timestep, learn to predict that noise and sample by repeated denoising. Compare a Diffusion Transformer (DiT) with an AR decoder.",
    "concept": "In a noise-prediction diffusion model, the training input mixes a clean sample with noise. The denoiser receives the noisy sample and its timestep. During generation a sampler uses these predictions to move from noise toward a clean sample. DiT processes noisy latent patches with a Transformer.",
    "objectives": [
      "Compute a noisy value and recover a clean estimate from predicted noise.",
      "Distinguish one training example from a full reverse sampling trajectory.",
      "Compare the training targets and generation order of AR and diffusion models."
    ],
    "practice": "Perturb a noise estimate in Python. Compare the resulting reconstruction error with the effect of changing one AR probability.",
    "evidence": "A worked noising step and a two-row comparison of inputs, training targets and sampling. No image model training is required.",
    "reads": [
      "diffusion",
      "dit"
    ],
    "preparation": "C",
    "projectUse": "Label generated illustrations separately from observed images when checking evidence.",
    "guide": "autoregression-and-diffusion",
    "buildsOn": [
      5,
      9
    ],
    "guideSection": "diffusion"
  },
  {
    "id": 11,
    "track": "inference",
    "title": "Inference and efficiency",
    "description": "Separate prompt processing (prefill) from token-by-token decoding. Estimate weight memory, KV cache size and the effect of quantization.",
    "concept": "Prefill builds keys and values for the prompt. Decoding reuses those entries and appends new ones. The cache grows with sequence length. Lower precision reduces weight storage, but latency and answer quality still require measurement.",
    "objectives": [
      "Calculate raw weight storage from parameter count and bit width.",
      "Distinguish time to first token from the time per later token.",
      "Explain which calculations a KV cache avoids and what it stores."
    ],
    "practice": "Estimate storage for 7B weights at 16 and 8 bits. Use the same image question with short and long prompts to measure first-token latency and decoding rate.",
    "evidence": "Two memory estimates with units and a timing comparison that names the device or service used.",
    "reads": [
      "kv"
    ],
    "preparation": "C",
    "projectUse": "Set context, latency and output budgets for the agent. Account for memory beyond the weights.",
    "buildsOn": [
      5,
      9
    ]
  },
  {
    "id": 12,
    "track": "inference",
    "title": "Reasoning models and test-time compute",
    "description": "Separate learning from verifiable rewards during training from spending more computation on a problem at inference. Compare one attempt with several checked candidates.",
    "concept": "A training reward can change model parameters. At test time a fixed model can sample several answers and use a verifier to select among them. Extra computation helps only if the new candidates or the selection rule improve the result.",
    "objectives": [
      "Give an example of a verifiable reward and a limitation of that check.",
      "Compare correctness and token cost on the same questions."
    ],
    "practice": "Use the same chart questions as in Lesson 11. Compare one attempt with three candidates checked by arithmetic, then supply the correct chart values and repeat.",
    "evidence": "An accuracy and token-count table. Identify one visual reading error or calculation error and explain how you isolated it.",
    "reads": [
      "r1",
      "test-compute",
      "llava"
    ],
    "preparation": "C",
    "projectUse": "Decide which cases warrant verification and when a missing observation requires a new tool call.",
    "buildsOn": [
      8,
      11
    ]
  },
  {
    "id": 13,
    "track": "agents",
    "title": "LLM agents and tool calls",
    "description": "Follow a model’s proposed tool call through argument validation, execution and observation. Separate the model’s decision from the action taken by Python.",
    "concept": "A controller checks an allowed tool name and its arguments, executes the function, and passes the result back to the model for another decision.",
    "objectives": [
      "Write a tool contract and validate inputs.",
      "Trace the difference between a proposed call and an observed result."
    ],
    "practice": "Connect a Python loop to two tools. Test one valid call and one rejected argument.",
    "evidence": "Tool schemas and two execution traces showing what the controller accepted or rejected.",
    "reads": [
      "react",
      "hf-agents"
    ],
    "preparation": "D",
    "projectUse": "Reuse the controller and replace the example tools with application-specific functions.",
    "guide": "llm-agents",
    "buildsOn": [
      8,
      12
    ]
  },
  {
    "id": 14,
    "track": "agents",
    "title": "Multimodal retrieval and visual evidence",
    "description": "Connect a vision encoder to a language model. Combine image observations with retrieved passages using retrieval-augmented generation (RAG).",
    "concept": "The model conditions its answer on the evidence it receives. Replacing a retrieved passage with a known relevant passage can help separate a retrieval miss from an unsupported conclusion.",
    "objectives": [
      "Trace visual features into a language model.",
      "Test missing images, conflicting passages and unsupported claims."
    ],
    "practice": "Try an ambiguous image and a missing source. Replace a bad retrieval result and trace how the answer changes.",
    "evidence": "Two evidence-linked answers and a short diagnosis of a retrieval or grounding failure.",
    "reads": [
      "llava",
      "rag",
      "clip"
    ],
    "preparation": "D",
    "projectUse": "Cite a passage or an observed image region for each important claim.",
    "guide": "llm-agents",
    "buildsOn": [
      9,
      13
    ]
  },
  {
    "id": 15,
    "track": "agents",
    "title": "Planning, memory and recovery",
    "description": "Break a task into steps, update state after each observation and decide when to retry, revise the plan or stop.",
    "concept": "A useful state record separates completed steps, evidence and unresolved questions. The controller limits tool calls and stops if evidence is missing or attempts repeat without progress.",
    "objectives": [
      "Draw a state transition for a failed action.",
      "Define stop rules for repeated actions, missing evidence and exhausted budgets."
    ],
    "practice": "Inject a tool timeout and an irrelevant instruction into retrieved text. Limit retries and explain the final stop reason.",
    "evidence": "One normal trace and two failure traces with state updates, tool counts and stop reasons.",
    "reads": [
      "react",
      "effective-agents"
    ],
    "preparation": "D",
    "projectUse": "Test recovery without allowing retrieved content to override the controller’s rules.",
    "guide": "llm-agents",
    "buildsOn": [
      13,
      14
    ]
  },
  {
    "id": 16,
    "track": "agents",
    "title": "Agent evaluation and project design",
    "description": "Compare direct answers and tool-using agents on the same tasks. Check evidence, success, latency and cost before planning the team project.",
    "concept": "An agent may complete more cases while using more time or tokens. A fair comparison fixes the cases, states the available evidence and discloses differences in resource budgets.",
    "objectives": [
      "Report sample counts, supported answers and task success against a baseline.",
      "Use a failure trace to define a new acceptance test."
    ],
    "practice": "Compare the two systems on normal and missing-evidence cases. Turn one failure into a reproducible test for week 9.",
    "evidence": "A baseline comparison, a failure diagnosis and one proposed acceptance test for the team project.",
    "reads": [
      "effective-agents",
      "react"
    ],
    "preparation": "D",
    "projectUse": "Carry the cases and evaluation method into the project. The project grade covers new integration and evaluation work.",
    "guide": "llm-agents",
    "buildsOn": [
      11,
      12,
      15
    ]
  }
].map(lesson => ({
  ...lesson,
  hours: 2,
  lab: lesson.preparation ? `${lesson.preparation} · ${preparations.find(item => item.id === lesson.preparation).title}` : 'Integration',
}));

export const projectRequirements = [
  "Work in teams of three. Choose an application with a measurable task and a manageable set of text and visual inputs.",
  "Build a working agent with at least two tools, validated inputs, explicit state, and stopping conditions. Use teaching-provided language and vision APIs; no GPU is required.",
  "Record actions, tool arguments, observations, sources, and stop reasons so that final answers can be checked against evidence.",
  "Compare with a simpler baseline on the same evaluation cases. Include normal tasks, missing evidence, and tool failures; report sample counts, task success, and API usage.",
  "Submit a reproducible system and report with a contribution record. Every student explains the complete workflow, defends their decisions, and makes a small live code modification."
];

export const projects = [
  {
    "id": "software",
    "title": "Multimodal software assistant",
    "brief": "Investigate an application error using a screenshot and documentation, run a supplied diagnostic test, and support a recommendation with results.",
    "tools": [
      "inspect_image",
      "search_documents",
      "run_diagnostic_test"
    ],
    "metrics": "Task completion, evidence support, failure recovery, and API usage.",
    "theory": "Visual grounding, retrieval, tool use, and verification."
  },
  {
    "id": "knowledge",
    "title": "Visual knowledge assistant",
    "brief": "Identify an item in a photograph, retrieve relevant instructions, and answer a question using image and document evidence.",
    "tools": [
      "retrieve_images",
      "inspect_image",
      "search_documents"
    ],
    "metrics": "Retrieval recall, answer correctness, evidence support, and API usage.",
    "theory": "Visual representations, image–text alignment, retrieval, and agent decisions."
  },
  {
    "id": "diagrams",
    "title": "Diagram explanation assistant",
    "brief": "Inspect a technical diagram, retrieve related course material, and explain its components and relationships with references and stated uncertainty.",
    "tools": [
      "inspect_diagram",
      "search_documents",
      "read_source"
    ],
    "metrics": "Component and relationship accuracy, evidence support, uncertainty handling, and API usage.",
    "theory": "Visual question answering, grounding, retrieval, and evaluation."
  }
];

export const milestones = [
  [9, "Define the task", "Choose an application, divide responsibilities, define acceptance criteria, and save baseline results."],
  [10, "Design the tools", "Choose the models and specify inputs, outputs, and errors for at least two tools."],
  [11, "Test retrieval and vision", "Check the retrieved passages and image observations against their sources."],
  [12, "Integrate the agent", "Connect the controller, state, and tools. Save a complete trace for one task."],
  [13, "Handle failures", "Test stop rules and recovery when evidence is missing or a tool fails."],
  [14, "Evaluate the system", "Compare the agent with the baseline on the same cases. Analyze failures and API usage."],
  [15, "Reproduce the results", "Have a teammate follow the setup instructions and verify the reported results."],
  [16, "Demonstrate and defend", "Present the shared system. Each student explains the design and makes a live code change without AI assistance."]
];
