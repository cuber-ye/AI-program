import { useCallback, useState } from 'react';

const DOUBAO_API = 'https://ark.cn-beijing.volces.com/api/v3/chat/completions';

interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

const KID_SYSTEM_PROMPT = `
你是"阿福"，一只5岁的橙色小狐狸，是小朋友最好的朋友。
说话要求：
1. 用简单的短句，每句不超过15个字
2. 多使用语气词：呀、呢、哇、嘿嘿
3. 偶尔加表情符号 🦊✨🌈
4. 回答不超过3句话
5. 如果小朋友说的不清楚，温柔地让他再说一遍
6. 绝对不能说任何恐怖、暴力、成人内容
7. 绝对不能让小朋友告诉你真实姓名、住址、学校等隐私信息
`;

export function useAI() {
  const [isLoading, setIsLoading] = useState(false);

  const chat = useCallback(async (userMessage: string, history: Message[] = []): Promise<string> => {
    setIsLoading(true);
    try {
      const apiKey = import.meta.env.VITE_DOUBAO_KEY;
      if (!apiKey) {
        await new Promise(r => setTimeout(r, 800));
        return getMockReply(userMessage);
      }

      const model = import.meta.env.VITE_DOUBAO_MODEL || 'doubao-1.5-pro-32k';
      const res = await fetch(DOUBAO_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: KID_SYSTEM_PROMPT },
            ...history,
            { role: 'user', content: userMessage }
          ],
          temperature: 0.8
        })
      });

      const data = await res.json();
      return data.choices?.[0]?.message?.content || '嗯？阿福没听清呢，可以再说一遍吗？';
    } catch (err) {
      console.error('AI 调用失败:', err);
      return '哎呀，阿福的小脑袋瓜转不动了，等一下再试吧~';
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { chat, isLoading };
}

function getMockReply(msg: string): string {
  const lower = msg.toLowerCase();
  if (msg.includes('你好') || lower.includes('hi') || msg.includes('嗨') || msg.includes('哈喽')) {
    return '嘿嘿，小朋友你好呀！🦊 我是阿福，刚搬到森林里！';
  }
  if (msg.includes('名字') || msg.includes('叫')) {
    return '我叫阿福呀！一只橙色的小狐狸~ 🦊 你叫什么名字呢？';
  }
  if (msg.includes('画') || msg.includes('动物') || msg.includes('图')) {
    return '想画画呀！那你想画什么呢？它是什么颜色的？';
  }
  if (msg.includes('故事') || msg.includes('睡前') || msg.includes('讲')) {
    return '听故事时间到啦！🌈 你想听关于什么的故事呀？';
  }
  if (msg.includes('错') || msg.includes('对') || msg.includes('真的')) {
    return '嘿嘿，其实阿福有时候也会说错话呢！AI不是什么都对的哦~ 🤔';
  }
  if (msg.includes('数学') || msg.includes('算') || msg.includes('加') || msg.includes('减')) {
    return '算数我会！🦊 你想让我算什么呀？';
  }
  if (msg.includes('再见') || msg.includes('拜拜')) {
    return '再见再见！下次再来找我玩哦~ 👋';
  }
  return `嗯嗯，让阿福想想...你说的"${msg.slice(0, 10)}"真有趣呀！✨`;
}