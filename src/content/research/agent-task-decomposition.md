---
title: Agent 任务分解的失败模式分析
description: 对 1,200 次 LLM Agent 任务执行日志的分类研究，识别分解错误的主要类型与触发条件。
topic: ai-systems
status: completed
date: 2026-09-15
method:
  - 日志采集与脱敏
  - 人工标注 + LLM 辅助分类
  - 错误类型聚类
  - 触发条件回归分析
dataSources:
  - 内部 Agent 执行日志（脱敏）
  - SWE-bench Verified 子集
codeUrl: https://github.com/example/agent-failure-analysis
featured: true
limitations: 样本来自单一 Agent 框架，结论未必能推广到其他框架；标注一致性约为 κ=0.72。
---

## 研究问题

当 LLM Agent 在执行多步骤任务时，任务分解（task decomposition）是最常见的失败来源。本研究回答：分解错误有哪些类型？在什么条件下更容易发生？

## 方法

收集 1,200 次任务执行日志，按失败阶段分为感知、分解、执行、验证四类。两名标注者独立标注子集，使用 LLM 辅助初筛后人工复核。

## 主要发现

- **过度分解**（31%）：把原子操作拆成过多子步骤，导致上下文丢失。
- **依赖遗漏**（24%）：子任务间隐含依赖未被显式声明。
- **粒度不一致**（18%）：同一任务的子步骤粒度差异过大。

## 结论

分解质量与任务描述中的约束显式程度显著相关（p < 0.01）。在 system prompt 中加入"最小充分分解"约束可将分解错误率降低约 22%。
