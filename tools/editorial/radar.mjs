export const radar = [
  ['OpenAI','openai','https://openai.com/'],
  ['Anthropic','anthropic','https://www.anthropic.com/'],
  ['Google IA','google','https://ai.google/'],
  ['Grok (xAI)','xai','https://grok.com/'],
  ['Kimi','kimi','https://www.kimi.com/'],
  ['DeepSeek','deepseek','https://www.deepseek.com/'],
  ['Qwen','qwen','https://qwen.ai/'],
  ['China','china'],['Agentes IA','agentes-ia'],['Voz y teclado','voz-y-teclado']
];
export function radarNav(){
  const sites = radar.filter(([, ,url])=>url).map(([name,,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`).join('');
  const topics = radar.map(([name,slug])=>`<a href="/temas/${slug}.html">${name}</a>`).join('');
  return `<nav class="topics radar" aria-label="En el radar">
    <div class="wrap"><span class="eyebrow">En el radar · Webs oficiales</span>${sites}</div>
    <div class="wrap"><span class="eyebrow">Noticias por tema</span>${topics}</div>
  </nav>`;
}
