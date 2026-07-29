import { NextRequest } from "next/server";

// 占卜类型提示词映射
const PROMPTS: Record<string, (data: Record<string, unknown>) => string> = {
  bazi: (d) => {
    const name = d.name || "缘主";
    const gender = d.gender === "male" ? "男" : "女";
    return `你是一位精通八字命理的大师。请为以下缘主进行专业的八字命理分析：

【基本信息】
姓名：${name}
性别：${gender}
出生日期：${d.year}年${d.month}月${d.day}日 ${d.hour || 12}时

请按以下结构输出专业分析：

## 📅 八字排盘
先根据出生时间推算四柱八字（年柱、月柱、日柱、时柱），列出天干地支。

## 🔮 五行分析
分析日主五行强弱、喜用神、忌神。

## 📊 十神格局
列出十神分布，分析命局格局特点。

## 🎯 性格特质
根据八字分析性格特点和天赋潜能。

## 💼 事业财运
分析事业发展方向和财运走势。

## ❤️ 感情婚姻
分析感情运势和婚姻状况。

## 🏥 健康提示
从五行角度给出健康保养建议。

## 📈 大运简析
简述当前和未来大运走向。

请用专业、温暖、有见地的语言，避免过于绝对化的断言。`;
  },

  ziwei: (d) => {
    const name = d.name || "缘主";
    const gender = d.gender === "male" ? "男" : "女";
    const isLunar = d.isLunar ? "（农历）" : "（阳历）";
    return `你是一位精通紫微斗数的大师。请为以下缘主进行专业的紫微斗数分析：

【基本信息】
姓名：${name}
性别：${gender}
出生日期：${d.year}年${d.month}月${d.day}日 ${d.hour || 12}时 ${isLunar}

请按以下结构输出专业分析：

## 🏠 十二宫位
列出命宫、兄弟、夫妻、子女、财帛、疾厄、迁移、交友、官禄、田宅、福德、父母十二宫的主星分布。

## ⭐ 十四主星
分析命盘中关键主星的性质和影响，重点分析命宫主星。

## 🔄 四化飞星
分析化禄、化权、化科、化忌的落宫和影响。

## 🎯 三方四正
分析命宫、财帛、官禄三方关系及对宫影响。

## 💫 身宫分析
分析身宫所在宫位对后天运势的影响。

## 📈 运限简析
简述当前大限（十年大运）和流年运势要点。

## 🌟 综合论断
结合以上分析，给出命盘的整体评估。

请用专业、有深度的语言进行解读。`;
  },

  tarot: (d) => {
    const cards = (d.cards as Array<{ name: string; reversed: boolean }>) || [];
    const spreadName =
      ({ single: "单牌占卜", three: "三牌阵（过去·现在·未来）", love: "爱情牌阵", celtic: "凯尔特十字" } as Record<string, string>)[
        d.spread as string
      ] || "自定义牌阵";

    const cardList = cards
      .map((c, i) => `${i + 1}. ${c.name}（${c.reversed ? "逆位 ⚠️" : "正位 ✨"}）`)
      .join("\n");

    return `你是一位经验丰富的塔罗占卜师。请为以下牌阵进行专业解读：

【牌阵】${spreadName}
【抽牌结果】
${cardList}

请按以下结构输出：

## 🃏 牌阵解读
首先说明这个牌阵的含义和适用场景。

## 📖 逐牌分析
对每一张牌进行详细解读，包括：
- 牌面象征意义
- 正位/逆位的含义
- 在当前牌阵位置中的作用

## 🔗 牌面关联
分析各牌之间的关联和互动关系。

## 💫 综合启示
给出整体性的解读和建议，帮助问卜者理解命运的提示。

## 🌈 行动建议
给出具体的、建设性的行动建议。

请用温暖、富有智慧的语言，既要有深度又要易于理解。`;
  },

  horoscope: (d) => {
    const sign = d.sign || "";
    const period = d.period || "今日";
    return `你是一位专业的星座运势分析师。请为以下星座生成运势解读：

【星座】${sign}
【时段】${period}

请按以下结构输出：

## 🌟 综合运势
给出${period}的整体运势评述和星级评分。

## ❤️ 感情运势
分析${period}的感情运，包括已有伴侣和单身两种情况。

## 💼 事业运势
分析${period}的工作和事业走势。

## 💰 财运
分析${period}的财运状况和注意事项。

## 🏥 健康运势
从身体和心理健康两方面给出建议。

## 🎨 幸运元素
列出${period}的幸运色、幸运数字、幸运方向。

## 📝 温馨提示
给出具体的建议和提醒。

请用热情、积极、有感染力的语言，让读者感受到正能量。`;
  },
};

const SYSTEM_PROMPTS: Record<string, string> = {
  bazi: "你是一位资深八字命理大师，精通四柱八字、五行生克、十神格局。请用专业、严谨又通俗易懂的语言进行解读。",
  ziwei: "你是一位紫微斗数专家，精通十二宫位、十四主星、四化飞星。请用专业、深入的语言解读命盘。",
  tarot: "你是一位经验丰富的塔罗占卜师，精通78张塔罗牌的正逆位含义和各种牌阵。请用温暖、富有智慧的语言解读牌面。",
  horoscope: "你是一位星座运势分析师，精通12星座特质和星象学。请用热情、积极的语言为用户带来正能量。",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body as { type: string; data: Record<string, unknown> };

    const promptFn = PROMPTS[type];
    const systemPrompt = SYSTEM_PROMPTS[type] || "你是一位玄学大师，请为用户进行专业解读。";

    if (!promptFn) {
      return Response.json({ error: `不支持的占卜类型: ${type}` }, { status: 400 });
    }

    const userPrompt = promptFn(data);

    // 检查 API key
    const apiKey = process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY;
    const apiBase = process.env.OPENAI_API_BASE || "https://api.openai.com/v1";
    const model = process.env.AI_MODEL || "gpt-3.5-turbo";

    if (!apiKey) {
      // 没有 API key 时返回模拟响应
      return handleMockResponse(type, data);
    }

    // 调用 OpenAI 兼容 API
    const response = await fetch(`${apiBase}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        stream: true,
        max_tokens: 3000,
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("AI API error:", response.status, errText);
      return handleMockResponse(type, data);
    }

    // 流式转发
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        const decoder = new TextDecoder();
        let buffer = "";

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed || !trimmed.startsWith("data: ")) continue;

              const data = trimmed.slice(6);
              if (data === "[DONE]") {
                controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                continue;
              }

              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content;
                if (content) {
                  controller.enqueue(encoder.encode(`data: ${content}\n\n`));
                }
              } catch {
                // 跳过无法解析的行
              }
            }
          }
        } catch (error) {
          console.error("Stream error:", error);
        } finally {
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Divination API error:", error);
    return Response.json({ error: "服务暂时不可用，请稍后重试" }, { status: 500 });
  }
}

// 模拟响应（无 API Key 时使用，演示流式输出效果）
async function handleMockResponse(type: string, data: Record<string, unknown>) {
  const name = data.name || "缘主";

  const mockTexts: Record<string, string> = {
    bazi: `## 📅 八字排盘 · ${name}

根据您提供的出生信息（${data.year}年${data.month}月${data.day}日${data.hour || 12}时），为您推算如下：

**年柱：** 庚午（路旁土）
**月柱：** 辛巳（白蜡金）
**日柱：** 丙申（山下火）
**时柱：** 甲午（沙中金）

> ⚠️ 以上为演示排盘结果。实际使用时，请配置 API Key 以获得精准的 AI 排盘和解读。

## 🔮 五行分析

日主丙火，生于巳月，得月令之助，火势偏旺。八字中火金相克，土为通关之神。

**喜用神：** 土、金
**忌神：** 水、木

## 🎯 性格特质

丙火日主，热情大方，有领导气质。巳月之火，如日中天，精力充沛，但有时过于急躁。善于表达，有创造力，适合从事需要热情和创意的行业。

## 💼 事业财运

中年运势较好，特别是进入土金大运后，财运会明显提升。适合从事金融、科技、教育等行业。

> 💡 **提示：** 当前为演示模式。请设置环境变量 \`OPENAI_API_KEY\` 或 \`DEEPSEEK_API_KEY\` 以获得 AI 实时精准解读。`,
    
    ziwei: `## 🏠 紫微斗数 · ${name} 命盘

根据您提供的出生信息（${data.year}年${data.month}月${data.day}日${data.hour || 12}时），为您排定紫微斗数命盘：

## 命盘十二宫

| 宫位 | 主星 | 辅星 |
|------|------|------|
| 命宫 | 紫微 | 天相 |
| 兄弟 | 天机 | - |
| 夫妻 | 天府 | 文昌 |
| 子女 | 太阴 | 天钺 |
| 财帛 | 贪狼 | 火星 |
| 疾厄 | 巨门 | - |
| 迁移 | 天同 | 左辅 |
| 交友 | 武曲 | 擎羊 |
| 官禄 | 太阳 | 右弼 |
| 田宅 | 天梁 | 禄存 |
| 福德 | 七杀 | - |
| 父母 | 破军 | 陀罗 |

> ⚠️ 以上为演示排盘结果。实际使用时，请配置 API Key 获得基于 iztro 引擎的精准排盘。

## ⭐ 命宫主星分析

紫微坐命，帝王之星，天生带有领袖气质。天相相伴，处事公正，有责任感。三方四正见武曲贪狼，事业心和执行力都很强...

> 💡 **提示：** 当前为演示模式。请设置 \`OPENAI_API_KEY\` 环境变量以获得完整 AI 解读。`,
    
    tarot: `## 🃏 塔罗占卜解读

您抽到的牌面为：

${(data.cards as Array<{ name: string; reversed: boolean }>)?.map((c, i) => `${i + 1}. **${c.name}** ${c.reversed ? "（逆位）" : "（正位）"}`).join("\n") || ""}

## 📖 逐牌解读

每张塔罗牌都蕴含着丰富的象征意义。塔罗牌的核心价值在于通过牌面的意象引发您的自我反思和内在觉察...

## 💫 综合启示

命运并非注定，塔罗牌是一面镜子，映照出您内心的状态和潜在的可能。真正的力量在于您的每一个选择。

> 💡 **提示：** 当前为演示模式。请设置 \`OPENAI_API_KEY\` 环境变量以获得完整的 AI 塔罗解读。`,
    
    horoscope: `## 🌟 ${data.sign || ""} · ${data.period || "今日"}运势

### 🌟 综合运势 ★★★★☆

今天整体运势不错，保持积极心态，会有意想不到的收获。这是充满活力和可能性的一天！

### ❤️ 感情运势 ★★★☆☆

已有伴侣的朋友今天适合安静地陪伴对方，简单的日常也能带来温馨。单身的朋友可能会在社交场合遇到有趣的人。

### 💼 事业运势 ★★★★☆

工作上有机会展现自己的能力，之前努力的项目可能看到成果。适合做出重要决策。

### 💰 财运 ★★★☆☆

正财运稳定，偏财运一般。不适合大额投资，但小额理财可以尝试。

### 🏥 健康运势 ★★★★☆

身体状况良好，注意保持规律作息。适合适度运动。

### 🎨 幸运元素
- 幸运色：紫色
- 幸运数字：7
- 幸运方向：东南

### 📝 温馨提示
今天适合与朋友聚会交流，也适合进行创意工作。保持开放的心态，拥抱新的可能性！

> 💡 **提示：** 当前为演示模式。请设置 \`OPENAI_API_KEY\` 环境变量以获得 AI 实时运势解读。`,
  };

  const text = mockTexts[type] || "演示模式中，请配置 API Key 以获得 AI 解读。";

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      // 模拟打字机效果，逐字输出
      for (let i = 0; i < text.length; i++) {
        controller.enqueue(encoder.encode(`data: ${text[i]}\n\n`));
        await new Promise((resolve) => setTimeout(resolve, 15 + Math.random() * 15));
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
