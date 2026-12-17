import { GoogleGenAI } from '@google/genai';
import { SKILL } from '../../ai/skill';
import veri from '../../data/veri.json';

export async function POST(request: Request) {
  let soru: unknown;
  try { ({ soru } = await request.json()); }
  catch { return Response.json({ hata: 'Geçersiz istek' }, { status: 400 }); }
  if (typeof soru !== 'string' || !soru.trim() || soru.length > 2000)
    return Response.json({ hata: 'Geçersiz soru' }, { status: 400 });
  if (!process.env.GEMINI_API_KEY)
    return Response.json({ hata: 'AI bağlantısı yapılandırılmadı.' }, { status: 503 });
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const interaction = await ai.interactions.create({
      model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
      input: SKILL + '\nÖrnek uygulama verisi (canlı cihaz stoku değildir):\n' + JSON.stringify(veri) + '\nKullanıcı sorusu: ' + soru
    });
    return Response.json({ cevap: interaction.output_text });
  } catch {
    return Response.json({ hata: 'AI şu an yanıt veremiyor.' }, { status: 503 });
  }
}
