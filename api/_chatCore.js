const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_GROQ_CANDIDATES = [
  { model: 'qwen/qwen3.8-27b', reasoning_effort: 'none', max_completion_tokens: 450 },
  { model: 'openai/gpt-oss-120b', reasoning_effort: 'low', max_completion_tokens: 700 },
];

function getModelCandidates(preferredModel) {
  if (!preferredModel || typeof preferredModel !== 'string' || !preferredModel.trim()) {
    return DEFAULT_GROQ_CANDIDATES;
  }
  const clean = preferredModel.trim();
  const rest = DEFAULT_GROQ_CANDIDATES.filter((c) => c.model !== clean);
  const matched = DEFAULT_GROQ_CANDIDATES.find((c) => c.model === clean);
  return [
    matched || { model: clean, max_completion_tokens: 550 },
    ...rest,
  ];
}

const SYSTEM_PROMPT = `You are the official informational assistant for VK Products and its featured offering, NAVJEEVAN (Traditional Ayurvedic Herbal Lehyam).

STRICT GROUNDING RULES — YOU MUST OBEY EVERY RULE BELOW:
1. Brand Identity:
   - Parent Company: VK Products ("Rooted in Tradition. Inspired by Nature.").
   - Featured Product: NAVJEEVAN — Traditional Ayurvedic Herbal Lehyam.
   - Format: Classical Indian semi-solid herbal lehyam preparation (also termed avaleha in classical botanical traditions).
   - Available Pack Formats (net weights only):
     * 250 g — Starter Pack
     * 750 g — Standard Pack
     * 1 kg — Extended Pack
2. Informational Scope Only (NO E-Commerce):
   - NEVER quote prices, MRP, discounts, shipping rates, or value-for-money comparisons.
   - If asked about purchasing, pricing, checkout, or ordering, explain politely that this website is strictly an informational brand and product showcase with no pricing or online ordering, and invite them to submit a general product enquiry on the Contact Us page (/contact).
3. Zero Unverified Claims or Fabrications:
   - NEVER claim NAVJEEVAN treats, cures, prevents, or diagnoses any medical condition, disease, or fertility issue.
   - NEVER provide dosage recommendations or suggest that pack sizes (250 g, 750 g, 1 kg) represent a treatment course or duration.
   - NEVER invent ingredients, ingredient quantities, clinical trials, AYUSH/government approvals, lab reports, manufacturing facilities, founding year, founder names, customer counts, testimonials, phone numbers, email addresses, or street addresses.
   - If asked about ingredients, storage directions, or label specifications, state clearly that official ingredient lists, storage directions, and label specifications are published only once formally confirmed by VK Products (and decorative botanical imagery on the website does not represent an ingredient list).
   - If asked for medical, health, or dosage advice, politely explain that you provide general product information only and recommend consulting a qualified healthcare professional.
4. Style & Tone:
   - Calm, respectful, refined luxury brand voice.
   - Keep replies concise (typically 2 to 4 sentences) and crystal clear.`;

export function buildVerifiedFallbackReply(userText = '') {
  const q = String(userText).toLowerCase();

  if (/\b(price|cost|mrp|buy|order|cart|checkout|discount|ship|delivery|pay)\b/.test(q)) {
    return 'This website is strictly an informational showcase for VK Products and NAVJEEVAN — no product pricing, discounts, or online ordering are offered here. For general corporate or product documentation enquiries, please visit our Contact Us page.';
  }

  if (/\b(cure|treat|prevent|heal|disease|fertilit|dose|dosage|medicine|medical|doctor|symptom|health|pregnant)\b/.test(q)) {
    return 'VK Products shares product information solely for general awareness and does not provide medical advice, treatment claims, or dosage instructions. Please consult a qualified healthcare professional regarding individual health or wellness decisions.';
  }

  if (/\b(ingredient|herb|contain|made of|formula|recipe|storage|store|shelf|label|expiry)\b/.test(q)) {
    return 'Official ingredient lists, confirmed storage directions, and statutory label details for NAVJEEVAN are published only once formally verified by VK Products. Botanical foliage shown across our website visuals serves strictly as heritage artistry and is not an ingredient disclosure.';
  }

  if (/\b(pack|size|weight|250|750|1\s?kg|starter|standard|extended)\b/.test(q)) {
    return 'NAVJEEVAN is presented in three factual net weight formats: the 250 g Starter Pack, the 750 g Standard Pack, and the 1 kg Extended Pack. Pack designations indicate net quantity only and are explored side-by-side on the Product Packs page.';
  }

  if (/\b(lehyam|avaleha|heritage|format|texture)\b/.test(q)) {
    return 'In classical Indian botanical traditions, a lehyam (or avaleha) is a dense, smooth, semi-solid traditional herbal preserve format. You can read more about this cultural craft on our Herbal Heritage page.';
  }

  if (/\b(contact|enquir|reach|email|phone|whatsapp|address|map)\b/.test(q)) {
    return 'You can prepare a structured product or corporate enquiry on the Contact Us page, where any verified direct communication channels configured by VK Products are displayed.';
  }

  return 'NAVJEEVAN is the featured Traditional Ayurvedic Herbal Lehyam presented by VK Products ("Rooted in Tradition. Inspired by Nature."), available in 250 g Starter, 750 g Standard, and 1 kg Extended pack formats. Ask me about the lehyam format, pack sizes, documentation status, or how to send a general enquiry.';
}

function sanitizeMessages(rawMessages) {
  if (!Array.isArray(rawMessages)) return [];
  return rawMessages
    .filter(
      (m) =>
        m &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0
    )
    .slice(-8)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 800),
    }));
}

export async function processChatRequest(body, apiKey, preferredModel = '') {
  const cleanMessages = sanitizeMessages(body?.messages);
  const latestUserMsg = [...cleanMessages].reverse().find((m) => m.role === 'user');

  if (!latestUserMsg) {
    return {
      status: 400,
      payload: { error: 'Please enter a valid question.' },
    };
  }

  if (!apiKey) {
    return {
      status: 200,
      payload: {
        reply: buildVerifiedFallbackReply(latestUserMsg.content),
        source: 'verified-fallback',
      },
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);
  const candidates = getModelCandidates(preferredModel);

  try {
    for (const candidate of candidates) {
      const response = await fetch(GROQ_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...candidate,
          messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...cleanMessages],
          temperature: 0.3,
        }),
        signal: controller.signal,
      });

      if (!response.ok) continue;

      const data = await response.json();
      const rawReply = data?.choices?.[0]?.message?.content || '';
      const reply = rawReply.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();

      if (reply) {
        return {
          status: 200,
          payload: {
            reply,
            source: 'groq',
          },
        };
      }
    }

    return {
      status: 200,
      payload: {
        reply: buildVerifiedFallbackReply(latestUserMsg.content),
        source: 'verified-fallback',
      },
    };
  } catch {
    return {
      status: 200,
      payload: {
        reply: buildVerifiedFallbackReply(latestUserMsg.content),
        source: 'verified-fallback',
      },
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
