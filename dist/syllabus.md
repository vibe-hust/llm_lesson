# Foundation Models and AI Agents

HUST School of Software Engineering · Spring 2027

2025 AI Large Model Experimental Class · Second-year undergraduates

## Two connected courses

1. **Core Principles and Frontier Applications of Large Models (SSE0017):** weeks 1–8, 32 teaching hours, 2 credits.
2. **Large Models and AI Agents: Project Design (SSE0018):** weeks 9–16, 32 teaching hours, 2 credits, teams of three.

Both courses run in spring 2027. Students choose different applications under common project requirements and assessment criteria.

## Lecture schedule

Dates are provisional and assume Week 1 starts on Monday, Feb 22, 2027.

Weeks 1–8 · Room 212, East Building 12 · Wuhan time (UTC+8)

| Day | Time | Periods |
| --- | --- | --- |
| Tuesday | 14:00–15:35 | 5–6 |
| Friday | 10:10–11:50 | 3–4 |

## Starting point and required depth

Students know Python and have studied programming, data structures, calculus, linear algebra, probability, and introductory AI. Prior neural-network training or PyTorch experience is not assumed. The first four hours introduce losses, gradients, automatic differentiation, tensor shapes, and a training loop.

The required level is understand and implement: calculate attention, trace tensor dimensions, explain training objectives, and implement core components. Use automatic differentiation for training. Students score an autoregressive sequence and work through one diffusion step. Training a full diffusion model and lengthy mathematical derivations are optional.

## Computing resources

Required work runs on student laptops with teaching-provided language and vision APIs. No GPU is required. Small model experiments use supplied CPU training pipelines and datasets; image–text retrieval can use supplied pretrained embeddings. Projects record API usage alongside task success. The browser exercises use standard-library Python, and the browser agent example uses a deterministic mock model rather than a live API.

## Learning outcomes

Students will implement attention and assemble a Transformer block. They will distinguish pre-training, scaling, prompting and alignment, compare AR generation with diffusion, and measure how inference budgets affect reasoning. They will connect image and text retrieval to a bounded agent and evaluate its decisions against evidence. Each student will explain the complete workflow and modify part of the implementation.

## Teaching allocation

- Neural networks & PyTorch: 4 hours.
- Transformers & AR: 8 hours.
- Training & alignment: 4 hours.
- Vision & diffusion: 4 hours.
- Reasoning & inference: 4 hours.
- LLM agents: 8 hours.

## Lesson sequence

Sixteen lessons of two teaching hours each. Each practical task contributes to one of four individual preparation exercises, rather than creating a separate assignment for every lesson. The final lesson turns a failed evaluation into a test for the team project.

### 01. How a neural network learns

Week 1 · Tuesday, Feb 23, 2027 · 14:00–15:35 · Periods 5–6

Neural networks & PyTorch · 2 hours

Follow one prediction from loss to gradient to parameter update. Use held-out data to spot overfitting.

**Essential idea:** A model learns by updating parameters to reduce a loss on training examples. Evaluate the result on separate data.

**Learning objectives:**

- Identify inputs, targets, and trainable parameters.
- Explain one gradient update and why held-out data matters.

**Practice:** Modify a supplied small model and compare training and validation curves on a laptop.

**Evidence:** An annotated learning curve and an explanation of one failed training run.

**Preparation exercise:** A · Foundations and attention

**Connection to course design:** Separate development cases from evaluation cases when defining the project baseline.

**Reading:** [Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html).

### 02. Tensors and training with PyTorch

Week 1 · Friday, Feb 26, 2027 · 10:10–11:50 · Periods 3–4

Neural networks & PyTorch · 2 hours

Trace a batch through a PyTorch training loop. Track tensor shapes and see how autograd computes gradients.

Builds on lessons 1.

**Essential idea:** PyTorch records operations so gradients can be computed automatically. A training loop updates parameters; an evaluation loop measures predictions without updating them.

**Learning objectives:**

- Trace tensor shapes through a small network.
- Complete a training loop using automatic differentiation and separate evaluation data.

**Practice:** Complete a supplied CPU training loop. Inspect gradients and correct a deliberately introduced shape error.

**Evidence:** A working loop, a tensor-shape trace, and an explanation of training versus evaluation.

**Preparation exercise:** A · Foundations and attention

**Connection to course design:** Write small component checks and distinguish model inference from model training.

**Reading:** [Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html).

### 03. Tokens, patches and self-attention

Week 2 · Tuesday, Mar 2, 2027 · 14:00–15:35 · Periods 5–6

Transformers & AR · 2 hours

Turn words and image patches into vectors, add position information and use queries, keys and values to mix information across positions.

Builds on lessons 2.

**Essential idea:** Each token or image patch becomes a vector. Add a position signal to distinguish different orders. Compute scaled query–key scores and use softmax to form a weighted sum of values.

**Learning objectives:**

- Calculate the sequence length for two image patch sizes.
- Work out one row of scaled dot-product attention by hand.

**Practice:** Tokenize a short sentence, split an image into patches and check one attention row in Python.

**Evidence:** An annotated shape diagram and a hand calculation that agrees with the program.

**Preparation exercise:** A · Foundations and attention

**Connection to course design:** Estimate how many text tokens and image patches a request needs.

**Reading:** [Attention Is All You Need](https://arxiv.org/abs/1706.03762); [An Image is Worth 16×16 Words](https://arxiv.org/abs/2010.11929); [LLM Course](https://huggingface.co/learn/llm-course/chapter1/1).

### 04. Build a Transformer block

Week 2 · Friday, Mar 5, 2027 · 10:10–11:50 · Periods 3–4

Transformers & AR · 2 hours

Trace a causal mask, multiple attention heads, residual connections, normalization and a feed-forward layer through one block.

Builds on lessons 3.

**Essential idea:** Each head mixes information across allowed positions. A feed-forward network transforms each position separately. Residual paths keep the input available to later layers. A causal mask blocks attention to future positions.

**Learning objectives:**

- Trace the shapes through head splitting and concatenation.
- Explain and test why later tokens cannot change earlier outputs under a causal mask.

**Practice:** Complete a small PyTorch block. Replace the last token and compare earlier outputs with the mask on and off.

**Evidence:** The two attention matrices, a shape trace and a test for future-token leakage.

**Preparation exercise:** A · Foundations and attention

**Connection to course design:** Reuse the tested block for language and vision. Keep the visibility test as a regression check.

**Reading:** [Attention Is All You Need](https://arxiv.org/abs/1706.03762); [Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html).

### 05. Autoregressive (AR) models

Week 3 · Tuesday, Mar 9, 2027 · 14:00–15:35 · Periods 5–6

Transformers & AR · 2 hours

Factor a sequence into next-token probabilities. Train on shifted targets with a causal mask, then generate one token at a time.

Builds on lessons 4.

**Essential idea:** For three tokens A, B and C, the joint probability is P(A) × P(B | A) × P(C | A, B). During training the correct prefixes are available in parallel. During sampling the model feeds each generated token back into the next prediction.

**Learning objectives:**

- Construct shifted inputs and targets, including the end token.
- Compute sequence probability and explain next-token cross-entropy.
- Distinguish greedy decoding from temperature sampling.

**Practice:** Score a three-token sequence by hand. Add a vocabulary head to the block and compare two decoding settings on the same prefix.

**Evidence:** One probability calculation, the target shift and two continuations from a tiny language model.

**Preparation exercise:** B · One block, text and images

**Connection to course design:** Choose a decoding policy and an output limit for tool arguments.

**Reading:** [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165); [Attention Is All You Need](https://arxiv.org/abs/1706.03762).

### 06. Pre-training and scaling laws

Week 3 · Friday, Mar 12, 2027 · 10:10–11:50 · Periods 3–4

Training & alignment · 2 hours

Follow text from cleaning and deduplication to next-token training. Compare model size and training tokens at a fixed compute budget.

Builds on lessons 5.

**Essential idea:** Pre-training turns unlabeled sequences into targets by shifting the tokens. A scaling law is an empirical relationship measured over a range of runs. Under a fixed compute budget, increasing parameter count can leave fewer tokens to train on.

**Learning objectives:**

- Separate training and validation examples before checking loss.
- Read a fixed-compute curve and explain the trade-off between parameter count and token count.

**Practice:** Find a duplicate across two data splits. Use a published curve to choose between two training runs with comparable compute.

**Evidence:** A marked validation example and a short justification based on the curve, including one limit of extrapolation.

**Preparation exercise:** B · One block, text and images

**Connection to course design:** Check for overlap between development and evaluation data before comparing model sizes.

**Reading:** [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556); [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165).

### 07. In-context learning and induction heads

Week 4 · Tuesday, Mar 16, 2027 · 14:00–15:35 · Periods 5–6

Transformers & AR · 2 hours

Keep the pretrained weights fixed and change the prompt. Trace why “z m r … z” can favor m while “z k r … z” can favor k.

Builds on lessons 5, 6.

**Essential idea:** In a simple induction circuit a previous-token head leaves information about the earlier z at its successor. A later head attends to that successor and can promote it as the next token. This explains one copying pattern, not every form of in-context learning.

**Learning objectives:**

- Distinguish changing a prompt from updating weights.
- Trace the earlier successor and design a control without a repeated prefix.

**Practice:** Compare the two prompts. For exercise B, reproduce the Python-model row of Figure 1 in the weight-space study.

**Evidence:** Compare the candidate heads predicted from weights with the authors’ measured copying scores. Explain one mismatch or agreement.

**Preparation exercise:** B · One block, text and images

**Connection to course design:** Test whether demonstrations change tool choices while the model stays fixed.

**Reading:** [In-context Learning and Induction Heads](https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html#definition-of-induction-heads); [A Mathematical Framework for Transformer Circuits](https://transformer-circuits.pub/2021/framework/index.html#induction-heads); [Sparks of Weight-Space Programming](https://rikiyat.github.io/blog/weight-space-programming/); [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165).

### 08. Post-training and alignment

Week 4 · Friday, Mar 19, 2027 · 10:10–11:50 · Periods 3–4

Training & alignment · 2 hours

Compare supervised fine-tuning (SFT) on demonstrations with learning from preference pairs. Follow one request from a base model to an instruction-tuned assistant.

Builds on lessons 6, 7.

**Essential idea:** SFT fits example responses. A common reinforcement learning from human feedback (RLHF) pipeline learns a reward model from rankings and optimizes a policy. Direct preference optimization (DPO) instead trains from preferred and rejected responses relative to a reference model.

**Learning objectives:**

- Identify which parts of an example are the instruction and the target.
- Separate instruction following, factual accuracy and user preference.

**Practice:** Write one demonstration and one preference pair. Score two responses separately for format and factual correctness.

**Evidence:** A labeled example pair and a case where an answer follows the requested format but gives an incorrect result.

**Preparation exercise:** B · One block, text and images

**Connection to course design:** Check structured tool arguments in code even when a model follows the requested format.

**Reading:** [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155); [Direct Preference Optimization](https://arxiv.org/abs/2305.18290).

### 09. Vision Transformers and CLIP

Week 5 · Tuesday, Mar 23, 2027 · 14:00–15:35 · Periods 5–6

Vision & diffusion · 2 hours

Use image patches for classification, then match images and captions with CLIP. Compare ranking a caption with generating an answer about the image.

Builds on lessons 3, 4, 6.

**Essential idea:** A ViT can pool patch representations to predict a class. CLIP aligns image and text encoders by increasing agreement for matched pairs relative to other pairs. Similarity can rank captions or images.

**Learning objectives:**

- Compare input shapes, masks and output heads for a language model and a ViT.
- Explain why a high similarity score can still yield a wrong match.
- Distinguish a retrieval score from a generated answer to an image question.

**Practice:** Add a classifier to the shared block. Rank captions using supplied embeddings and inspect a hard negative.

**Evidence:** A small image classification run and a comparison with the autoregressive model. Keep the retrieval results for exercise C.

**Preparation exercise:** B · One block, text and images

**Connection to course design:** Choose an image encoder and inspect what the top retrieved match actually supports.

**Reading:** [An Image is Worth 16×16 Words](https://arxiv.org/abs/2010.11929); [Learning Transferable Visual Models](https://arxiv.org/abs/2103.00020); [DINOv2](https://arxiv.org/abs/2304.07193); [Visual Instruction Tuning](https://arxiv.org/abs/2304.08485).

### 10. Diffusion models and DiT

Week 5 · Friday, Mar 26, 2027 · 10:10–11:50 · Periods 3–4

Vision & diffusion · 2 hours

Add Gaussian noise at a chosen timestep, learn to predict that noise and sample by repeated denoising. Compare a Diffusion Transformer (DiT) with an AR decoder.

Builds on lessons 5, 9.

**Essential idea:** In a noise-prediction diffusion model, the training input mixes a clean sample with noise. The denoiser receives the noisy sample and its timestep. During generation a sampler uses these predictions to move from noise toward a clean sample. DiT processes noisy latent patches with a Transformer.

**Learning objectives:**

- Compute a noisy value and recover a clean estimate from predicted noise.
- Distinguish one training example from a full reverse sampling trajectory.
- Compare the training targets and generation order of AR and diffusion models.

**Practice:** Perturb a noise estimate in Python. Compare the resulting reconstruction error with the effect of changing one AR probability.

**Evidence:** A worked noising step and a two-row comparison of inputs, training targets and sampling. No image model training is required.

**Preparation exercise:** C · Visual evidence and inference

**Connection to course design:** Label generated illustrations separately from observed images when checking evidence.

**Reading:** [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239); [Scalable Diffusion Models with Transformers](https://arxiv.org/abs/2212.09748).

### 11. Inference and efficiency

Week 6 · Tuesday, Mar 30, 2027 · 14:00–15:35 · Periods 5–6

Reasoning & inference · 2 hours

Separate prompt processing (prefill) from token-by-token decoding. Estimate weight memory, KV cache size and the effect of quantization.

Builds on lessons 5, 9.

**Essential idea:** Prefill builds keys and values for the prompt. Decoding reuses those entries and appends new ones. The cache grows with sequence length. Lower precision reduces weight storage, but latency and answer quality still require measurement.

**Learning objectives:**

- Calculate raw weight storage from parameter count and bit width.
- Distinguish time to first token from the time per later token.
- Explain which calculations a KV cache avoids and what it stores.

**Practice:** Estimate storage for 7B weights at 16 and 8 bits. Use the same image question with short and long prompts to measure first-token latency and decoding rate.

**Evidence:** Two memory estimates with units and a timing comparison that names the device or service used.

**Preparation exercise:** C · Visual evidence and inference

**Connection to course design:** Set context, latency and output budgets for the agent. Account for memory beyond the weights.

**Reading:** [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180).

### 12. Reasoning models and test-time compute

Week 6 · Friday, Apr 2, 2027 · 10:10–11:50 · Periods 3–4

Reasoning & inference · 2 hours

Separate learning from verifiable rewards during training from spending more computation on a problem at inference. Compare one attempt with several checked candidates.

Builds on lessons 8, 11.

**Essential idea:** A training reward can change model parameters. At test time a fixed model can sample several answers and use a verifier to select among them. Extra computation helps only if the new candidates or the selection rule improve the result.

**Learning objectives:**

- Give an example of a verifiable reward and a limitation of that check.
- Compare correctness and token cost on the same questions.

**Practice:** Use the same chart questions as in Lesson 11. Compare one attempt with three candidates checked by arithmetic, then supply the correct chart values and repeat.

**Evidence:** An accuracy and token-count table. Identify one visual reading error or calculation error and explain how you isolated it.

**Preparation exercise:** C · Visual evidence and inference

**Connection to course design:** Decide which cases warrant verification and when a missing observation requires a new tool call.

**Reading:** [DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/abs/2501.12948); [Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters](https://arxiv.org/abs/2408.03314); [Visual Instruction Tuning](https://arxiv.org/abs/2304.08485).

### 13. LLM agents and tool calls

Week 7 · Tuesday, Apr 6, 2027 · 14:00–15:35 · Periods 5–6

LLM agents · 2 hours

Follow a model’s proposed tool call through argument validation, execution and observation. Separate the model’s decision from the action taken by Python.

Builds on lessons 8, 12.

**Essential idea:** A controller checks an allowed tool name and its arguments, executes the function, and passes the result back to the model for another decision.

**Learning objectives:**

- Write a tool contract and validate inputs.
- Trace the difference between a proposed call and an observed result.

**Practice:** Connect a Python loop to two tools. Test one valid call and one rejected argument.

**Evidence:** Tool schemas and two execution traces showing what the controller accepted or rejected.

**Preparation exercise:** D · Build and evaluate an agent

**Connection to course design:** Reuse the controller and replace the example tools with application-specific functions.

**Reading:** [ReAct](https://arxiv.org/abs/2210.03629); [AI Agents Course](https://huggingface.co/learn/agents-course/unit0/introduction).

### 14. Multimodal retrieval and visual evidence

Week 7 · Friday, Apr 9, 2027 · 10:10–11:50 · Periods 3–4

LLM agents · 2 hours

Connect a vision encoder to a language model. Combine image observations with retrieved passages using retrieval-augmented generation (RAG).

Builds on lessons 9, 13.

**Essential idea:** The model conditions its answer on the evidence it receives. Replacing a retrieved passage with a known relevant passage can help separate a retrieval miss from an unsupported conclusion.

**Learning objectives:**

- Trace visual features into a language model.
- Test missing images, conflicting passages and unsupported claims.

**Practice:** Try an ambiguous image and a missing source. Replace a bad retrieval result and trace how the answer changes.

**Evidence:** Two evidence-linked answers and a short diagnosis of a retrieval or grounding failure.

**Preparation exercise:** D · Build and evaluate an agent

**Connection to course design:** Cite a passage or an observed image region for each important claim.

**Reading:** [Visual Instruction Tuning](https://arxiv.org/abs/2304.08485); [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401); [Learning Transferable Visual Models](https://arxiv.org/abs/2103.00020).

### 15. Planning, memory and recovery

Week 8 · Tuesday, Apr 13, 2027 · 14:00–15:35 · Periods 5–6

LLM agents · 2 hours

Break a task into steps, update state after each observation and decide when to retry, revise the plan or stop.

Builds on lessons 13, 14.

**Essential idea:** A useful state record separates completed steps, evidence and unresolved questions. The controller limits tool calls and stops if evidence is missing or attempts repeat without progress.

**Learning objectives:**

- Draw a state transition for a failed action.
- Define stop rules for repeated actions, missing evidence and exhausted budgets.

**Practice:** Inject a tool timeout and an irrelevant instruction into retrieved text. Limit retries and explain the final stop reason.

**Evidence:** One normal trace and two failure traces with state updates, tool counts and stop reasons.

**Preparation exercise:** D · Build and evaluate an agent

**Connection to course design:** Test recovery without allowing retrieved content to override the controller’s rules.

**Reading:** [ReAct](https://arxiv.org/abs/2210.03629); [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents).

### 16. Agent evaluation and project design

Week 8 · Friday, Apr 16, 2027 · 10:10–11:50 · Periods 3–4

LLM agents · 2 hours

Compare direct answers and tool-using agents on the same tasks. Check evidence, success, latency and cost before planning the team project.

Builds on lessons 11, 12, 15.

**Essential idea:** An agent may complete more cases while using more time or tokens. A fair comparison fixes the cases, states the available evidence and discloses differences in resource budgets.

**Learning objectives:**

- Report sample counts, supported answers and task success against a baseline.
- Use a failure trace to define a new acceptance test.

**Practice:** Compare the two systems on normal and missing-evidence cases. Turn one failure into a reproducible test for week 9.

**Evidence:** A baseline comparison, a failure diagnosis and one proposed acceptance test for the team project.

**Preparation exercise:** D · Build and evaluate an agent

**Connection to course design:** Carry the cases and evaluation method into the project. The project grade covers new integration and evaluation work.

**Reading:** [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents); [ReAct](https://arxiv.org/abs/2210.03629).

## Four individual preparation exercises

Complete these during the theory course. Reuse components and methods during course design, but do not count the same submitted work toward both course grades.

- **A: Foundations and attention (lessons 1–4).** A training-loop check, tensor-shape annotations, hand-calculated attention and tests for causal masking. Course-design connection: Model reasoning, component checks, and evaluation discipline.
- **B: One block, text and images (lessons 5–9).** Use the same block for next-token prediction and image classification. Compare the targets and masks. Include the Lesson 7 weight-space result and explain what changes during pre-training, post-training and prompting. Course-design connection: Architecture explanations and informed choices about model inputs and context.
- **C: Visual evidence and inference (lessons 10–12).** A short AR and diffusion comparison, image–text retrieval results and a visual question-answering check. Compare accuracy, latency and token costs on the same examples. Course-design connection: Choose evidence tools and select an inference budget based on observed errors.
- **D: Build and evaluate an agent (lessons 13–16).** A two-tool controller, source-linked observations, stop rules, success and failure traces and a baseline comparison. Course-design connection: A controller and evaluation harness ready for application-specific integration.

## Common course-design requirements

- Work in teams of three. Choose an application with a measurable task and a manageable set of text and visual inputs.
- Build a working agent with at least two tools, validated inputs, explicit state, and stopping conditions. Use teaching-provided language and vision APIs; no GPU is required.
- Record actions, tool arguments, observations, sources, and stop reasons so that final answers can be checked against evidence.
- Compare with a simpler baseline on the same evaluation cases. Include normal tasks, missing evidence, and tool failures; report sample counts, task success, and API usage.
- Submit a reproducible system and report with a contribution record. Every student explains the complete workflow, defends their decisions, and makes a small live code modification.

## Example applications

Teams may choose an application beyond these examples while meeting the same requirements. These are task briefs; the system and its evaluation are student deliverables.

### Multimodal software assistant

Investigate an application error using a screenshot and documentation, run a supplied diagnostic test, and support a recommendation with results.

**Example tools:** `inspect_image`, `search_documents`, `run_diagnostic_test`.

**Evaluation:** Task completion, evidence support, failure recovery, and API usage.

**Theory connection:** Visual grounding, retrieval, tool use, and verification.

### Visual knowledge assistant

Identify an item in a photograph, retrieve relevant instructions, and answer a question using image and document evidence.

**Example tools:** `retrieve_images`, `inspect_image`, `search_documents`.

**Evaluation:** Retrieval recall, answer correctness, evidence support, and API usage.

**Theory connection:** Visual representations, image–text alignment, retrieval, and agent decisions.

### Diagram explanation assistant

Inspect a technical diagram, retrieve related course material, and explain its components and relationships with references and stated uncertainty.

**Example tools:** `inspect_diagram`, `search_documents`, `read_source`.

**Evaluation:** Component and relationship accuracy, evidence support, uncertainty handling, and API usage.

**Theory connection:** Visual question answering, grounding, retrieval, and evaluation.

## Project schedule · Weeks 9–16

Four teaching hours per week. Dates show provisional week ranges. Class times and room will be announced separately.

- **Week 9 · Apr 19–25 · Define the task.** Choose an application, divide responsibilities, define acceptance criteria, and save baseline results.
- **Week 10 · Apr 26–May 2 · Design the tools.** Choose the models and specify inputs, outputs, and errors for at least two tools.
- **Week 11 · May 3–9 · Test retrieval and vision.** Check the retrieved passages and image observations against their sources.
- **Week 12 · May 10–16 · Integrate the agent.** Connect the controller, state, and tools. Save a complete trace for one task.
- **Week 13 · May 17–23 · Handle failures.** Test stop rules and recovery when evidence is missing or a tool fails.
- **Week 14 · May 24–30 · Evaluate the system.** Compare the agent with the baseline on the same cases. Analyze failures and API usage.
- **Week 15 · May 31–Jun 6 · Reproduce the results.** Have a teammate follow the setup instructions and verify the reported results.
- **Week 16 · Jun 7–13 · Demonstrate and defend.** Present the shared system. Each student explains the design and makes a live code change without AI assistance.

## Assessment

The two courses receive separate grades. Preparation exercises assess individual implementation and experimental evidence. Project assessment covers application-specific integration, evaluation, reproducibility, and individual understanding; reused preparation work is not graded twice.

**Theory course:** four individual assignments (A–D). Submit code, results and an explanation of your findings. The weight of each assignment will be announced separately.

**Project course:** system implementation 25%; evaluation and failure analysis 25%; engineering and reproducibility 15%; individual defense and live modification 35%.

The first three components receive a shared team score, totaling 65%. Each student earns the remaining 35% individually by explaining a design decision, diagnosing a failure, and making a small live code change. Every student must understand the complete agent workflow.

Implementation is assessed against the stated task, tool contracts, state, and stop rules. Evaluation includes a simpler baseline, normal and failure cases, evidence support, sample counts, and API usage. Reproducibility includes clear setup and execution instructions, recorded settings, and contribution records. Disclose differences in evidence access and resource budgets when comparing methods.

## AI assistance policy

AI assistance is allowed in individual exercises and team projects with disclosure. State what it helped with, which parts of the submission it affected, and how its output was verified. Students remain responsible for the correctness and evidence of their submissions.

Complete the individual defense and live code changes without AI assistance.

## Teaching preparation

Before teaching, prepare the CPU environment, starter notebooks, small datasets, pretrained embeddings, language and vision API access, tool interfaces, and evaluation cases. Publish assignment deadlines and API usage limits with the teaching schedule.

The website currently includes the attention calculator, scripted agent walkthrough, and detailed study guides on Transformers, autoregression and diffusion, and agents with runnable Python exercises. The full preparation notebooks, live API access, task datasets, and capstone sandbox still need to be prepared for delivery.

## References

- [Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html) — PyTorch. Tensors, gradients, and a complete training loop.
- [Attention Is All You Need](https://arxiv.org/abs/1706.03762) — Vaswani et al. · 2017. Read the attention equation and architecture diagram first.
- [In-context Learning and Induction Heads](https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html#definition-of-induction-heads) — Olsson et al. · 2022. Required for Lesson 7. Read “Induction Heads” under “Key Concepts” and trace how the head predicts a repeated continuation.
- [A Mathematical Framework for Transformer Circuits](https://transformer-circuits.pub/2021/framework/index.html#induction-heads) — Elhage et al. · 2021. Required for Lesson 7. Read “Induction Heads” and trace how a previous-token head helps a second head find the token to copy.
- [Sparks of Weight-Space Programming](https://rikiyat.github.io/blog/weight-space-programming/) — Takehi et al. · 2026. Required for Lesson 7. Read Experiment 3 and reproduce the Python-model row of Figure 1 for preparation exercise B.
- [An Image is Worth 16×16 Words](https://arxiv.org/abs/2010.11929) — Dosovitskiy et al. · 2020. Follow an image from patches to a classification output.
- [DINOv2](https://arxiv.org/abs/2304.07193) — Oquab et al. · 2023. Explore how pretrained visual features transfer to new tasks.
- [Learning Transferable Visual Models](https://arxiv.org/abs/2103.00020) — Radford et al. · 2021. Study image–text matching and zero-shot classification.
- [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239) — Ho et al. · 2020. Focus on the training target and iterative sampling process.
- [Scalable Diffusion Models with Transformers](https://arxiv.org/abs/2212.09748) — Peebles & Xie · 2022. Connect the Transformer block to image denoising.
- [Visual Instruction Tuning](https://arxiv.org/abs/2304.08485) — Liu et al. · 2023. Trace the connection between a visual encoder and an LLM.
- [ReAct](https://arxiv.org/abs/2210.03629) — Yao et al. · 2022. Follow the interaction between model decisions and external actions.
- [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) — Anthropic · 2024. Compare predefined workflows with dynamic tool selection.
- [AI Agents Course](https://huggingface.co/learn/agents-course/unit0/introduction) — Hugging Face. Selected exercises on tools, observations, and agent construction.
- [LLM Course](https://huggingface.co/learn/llm-course/chapter1/1) — Hugging Face. Selected chapters on tokenization and model adaptation.
- [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) — Brown et al. · 2020. Compare zero-shot and few-shot prompts for an autoregressive model.
- [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) — Hoffmann et al. · 2022. Read one fixed-compute curve and identify the trade-off between model size and training tokens.
- [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155) — Ouyang et al. · 2022. Use Figure 2 to separate demonstrations, human preferences and reinforcement learning.
- [Direct Preference Optimization](https://arxiv.org/abs/2305.18290) — Rafailov et al. · 2023. Compare the use of response pairs with a pipeline that trains a separate reward model.
- [DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/abs/2501.12948) — DeepSeek-AI · 2025. Look for examples of tasks with verifiable rewards. Distinguish training from evaluation.
- [Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters](https://arxiv.org/abs/2408.03314) — Snell et al. · 2024. Compare extra attempts and answer verification under a fixed inference budget.
- [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180) — Kwon et al. · 2023. Trace how the key–value cache grows during decoding.
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) — Lewis et al. · 2020. Follow a question from retrieval to an answer conditioned on retrieved passages.
