# Spring 2027 teaching slides

HUST School of Software Engineering · 2025 AI Large Model Experimental Class

The two PowerPoint files below contain all 280 slides in Chinese. Use **Presenter View** for explanations, worked answers, timing and sources. The same notes are available as Markdown for reading on GitHub. All slide text and 40 classroom tables are editable.

- [SSE0017 · Core Principles and Frontier Applications of Large Models](SSE0017.pptx) · 16 lectures, 224 slides
- [SSE0018 · Large Models and AI Agents: Project Design](SSE0018.pptx) · 8 workshops, 56 slides
- [Teaching schedule by slide](schedule.csv) · [English syllabus](../dist/syllabus.md) · [Course site](https://vibe-hust.github.io/llm_lesson/)

## SSE0017 · Weeks 1–8

Each lecture runs for two 45-minute periods. Tuesday classes meet from 14:00 to 15:35 and Friday classes from 10:10 to 11:50 in Room 212, East Building 12. Slide times use Wuhan time and exclude the break. The opening slide shares the first activity’s time.

Individual assignments A, B and C contribute 30%, 35% and 35%. The planned submission weeks are 3, 6 and 8. The teaching team will confirm the exact deadlines. In-class exercises have no separate grade.

| Week | Lecture | Topic | Pages | Assignment | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | [L01](./theory/L01.pptx) | 神经网络如何从样本中学习 | 1–14 | A | [讲解](notes/L01.md) |
| 1 | [L02](./theory/L02.pptx) | PyTorch 中的张量与训练循环 | 15–28 | A | [讲解](notes/L02.md) |
| 2 | [L03](./theory/L03.pptx) | 词元、图像块与自注意力 | 29–42 | A | [讲解](notes/L03.md) |
| 2 | [L04](./theory/L04.pptx) | 搭建 Transformer 模块 | 43–56 | A | [讲解](notes/L04.md) |
| 3 | [L05](./theory/L05.pptx) | 自回归模型与下一词元预测 | 57–70 | B | [讲解](notes/L05.md) |
| 3 | [L06](./theory/L06.pptx) | 预训练与规模规律 | 71–84 | B | [讲解](notes/L06.md) |
| 4 | [L07](./theory/L07.pptx) | 上下文学习与归纳头 | 85–98 | B | [讲解](notes/L07.md) |
| 4 | [L08](./theory/L08.pptx) | 后训练与对齐 | 99–112 | B | [讲解](notes/L08.md) |
| 5 | [L09](./theory/L09.pptx) | 视觉 Transformer 与图文对齐 | 113–126 | B | [讲解](notes/L09.md) |
| 5 | [L10](./theory/L10.pptx) | 扩散模型与 Diffusion Transformer | 127–140 | B | [讲解](notes/L10.md) |
| 6 | [L11](./theory/L11.pptx) | 推理效率与内存预算 | 141–154 | C | [讲解](notes/L11.md) |
| 6 | [L12](./theory/L12.pptx) | 推理模型与测试时计算 | 155–168 | C | [讲解](notes/L12.md) |
| 7 | [L13](./theory/L13.pptx) | LLM 智能体与工具调用 | 169–182 | C | [讲解](notes/L13.md) |
| 7 | [L14](./theory/L14.pptx) | 多模态检索、视觉问答与证据核对 | 183–196 | C | [讲解](notes/L14.md) |
| 8 | [L15](./theory/L15.pptx) | 智能体的计划、状态与异常恢复 | 197–210 | C | [讲解](notes/L15.md) |
| 8 | [L16](./theory/L16.pptx) | 智能体评测与课程设计交接 | 211–224 | C | [讲解](notes/L16.md) |

## SSE0018 · Weeks 9–16

Each workshop covers four 45-minute periods. Timing within each workshop is a teaching suggestion. The university will confirm meeting times and location separately. Teams of three select different applications and use the same evaluation criteria. A direct model response is the week 9 baseline. A fixed retrieval workflow is an optional additional comparison.

The shared 65% covers implementation (25%), evaluation and failure analysis (25%) and reproducibility (15%). Each student earns the other 35% through an individual defense and a live code change without AI assistance. Disclose AI use in preparation work and team submissions.

| Week | Workshop | Topic | Pages | Notes |
| --- | --- | --- | --- | --- |
| 9 | [W09](./project/W09.pptx) | 需求分析与基线 | 1–7 | [讲解](notes/W09.md) |
| 10 | [W10](./project/W10.pptx) | 模型选择与工具设计 | 8–14 | [讲解](notes/W10.md) |
| 11 | [W11](./project/W11.pptx) | 检索与图像理解 | 15–21 | [讲解](notes/W11.md) |
| 12 | [W12](./project/W12.pptx) | 智能体流程集成 | 22–28 | [讲解](notes/W12.md) |
| 13 | [W13](./project/W13.pptx) | 停止与异常恢复 | 29–35 | [讲解](notes/W13.md) |
| 14 | [W14](./project/W14.pptx) | 对照评测与错误分析 | 36–42 | [讲解](notes/W14.md) |
| 15 | [W15](./project/W15.pptx) | 复现与工程交付 | 43–49 | [讲解](notes/W15.md) |
| 16 | [W16](./project/W16.pptx) | 系统展示与个人答辩 | 50–56 | [讲解](notes/W16.md) |

## Classroom examples

The numerical cases, device manuals, costs and evaluation scores in the slides are illustrative. Use actual measurements for submissions. The homework uses the authors’ released behavioral records.

- [Check the numerical examples](examples/check_numbers.py) with Python 3 and the standard library.
- [Run one update and an attention check](examples/train_step.py) with PyTorch on a CPU.
- [Transformer fundamentals](https://vibe-hust.github.io/llm_lesson/lessons/transformer-fundamentals.html) includes the induction-head readings and the procedure for reproducing the Python-model row of Figure 1 in Experiment 3. Use the [starter](../dist/exercises/weight_space_homework.py) with NumPy and the linked source files. Record both predictions before checking the authors’ scores.
- [Autoregression and diffusion](https://vibe-hust.github.io/llm_lesson/lessons/autoregression-and-diffusion.html) covers sequence probability and a noise-prediction step.
- [LLM agents](https://vibe-hust.github.io/llm_lesson/lessons/llm-agents.html) runs real local Python tools with a deterministic mock model. Disclose when a result comes from a simulation.

From the repository root, run the following commands. The second command requires PyTorch.

```sh
python3 slides/examples/check_numbers.py
python3 slides/examples/train_step.py
python3 dist/exercises/transformer_fundamentals.py
python3 dist/exercises/autoregression_and_diffusion.py
python3 dist/exercises/llm_agents.py
```
