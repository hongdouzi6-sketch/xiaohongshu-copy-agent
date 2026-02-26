import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '..', '.env') });

import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import { buildSystemPrompt, buildUserPrompt } from './prompts.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// 智谱 AI（兼容 OpenAI 格式）
const llm = new OpenAI({
  apiKey: process.env.ZHIPU_API_KEY || '',
  baseURL: 'https://open.bigmodel.cn/api/paas/v4',
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '文案智能体 API 运行中' });
});

// 文案生成接口
app.post('/api/generate', async (req, res) => {
  try {
    const apiKey = process.env.ZHIPU_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: '未配置 ZHIPU_API_KEY',
        message: '请在 .env 文件中设置 ZHIPU_API_KEY 环境变量',
      });
    }

    const {
      accounts = ['recommend'],
      account,
      category = '床品套件',
      productName = '',
      features = '',
      sellingPoints = '',
      targetAudience = '',
      scene = '',
      season = '',
      regenerateFeedback = '',
      previousTitle = '',
      previousBody = '',
      previousTags = [],
    } = req.body;

    const accountList = Array.isArray(accounts) && accounts.length > 0
      ? accounts
      : [account || 'recommend'];

    const baseInput = {
      category,
      productName,
      features,
      sellingPoints,
      targetAudience,
      scene,
      season,
      regenerateFeedback: regenerateFeedback || undefined,
      previousTitle: previousTitle || undefined,
      previousBody: previousBody || undefined,
      previousTags: Array.isArray(previousTags) ? previousTags : [],
    };

    const ACCOUNT_NAMES = {
      sleep: '海澜之家家居睡眠官',
      rental: '海澜之家家居租房版',
      recommend: '海澜之家家居推荐官',
    };

    const results = [];
    for (const acc of accountList) {
      const systemPrompt = buildSystemPrompt(acc);
      const userPrompt = buildUserPrompt({
        ...baseInput,
        account: acc,
        regenerateFeedback: baseInput.regenerateFeedback,
        previousTitle: baseInput.previousTitle,
        previousBody: baseInput.previousBody,
        previousTags: baseInput.previousTags,
      });

      const completion = await llm.chat.completions.create({
        model: process.env.ZHIPU_MODEL || 'glm-4-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.8,
      });

      const content = completion.choices[0]?.message?.content || '';
      let parsed;
      try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('未找到有效 JSON');
        }
      } catch (parseError) {
        return res.status(500).json({
          error: '解析失败',
          message: 'AI 返回格式异常，请重试',
          raw: content,
        });
      }

      results.push({
        accountId: acc,
        accountName: ACCOUNT_NAMES[acc] || acc,
        title: parsed.title || '',
        body: parsed.body || '',
        tags: Array.isArray(parsed.tags) ? parsed.tags : [],
      });
    }

    res.json({
      success: true,
      data: results.length === 1 ? results[0] : results,
    });
  } catch (err) {
    console.error('Generate error:', err);
    const status = err.status || 500;
    const message = err.message || '生成失败，请稍后重试';
    res.status(status).json({
      error: '生成失败',
        message: err.message?.includes('API key') || err.message?.includes('apikey')
        ? '智谱 API Key 无效或未配置，请检查 .env'
        : message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 文案智能体 API 已启动: http://localhost:${PORT}`);
  if (!process.env.ZHIPU_API_KEY) {
    console.log('⚠️  提示: 请设置 ZHIPU_API_KEY 环境变量以启用 AI 生成功能\n');
  }
});
