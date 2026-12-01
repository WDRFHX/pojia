---
title: 面向研究写作的 Markdown 内容管线
description: 本站采用的内容管线设计：Astro Content Collections + Markdown + 统一元数据 schema。
topic: data-engineering
status: ongoing
date: 2026-10-02
method:
  - 内容建模
  - 静态站点生成
  - CI 校验
dataSources:
  - 本站源码
codeUrl: https://github.com/example/pojia
featured: true
limitations: 尚未接入搜索与评论；图片资源管理仍是手工流程。
---

## 背景

研究写作站的核心矛盾：内容要结构化（便于检索、统计、复用），但写作过程要轻量（Markdown 即可）。

## 设计

使用 Astro Content Collections 把内容分为 `research`（项目）与 `writing`（文章）两个集合，各自定义 schema。项目页额外要求方法、数据来源、局限性等证据字段。

## 取舍

- 放弃数据库换取零运维；代价是筛选只能走构建期。
- 元数据强制统一，代价是写作前需要想清楚分类。
