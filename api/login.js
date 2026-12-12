const db = require('./_supabase');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST만 가능해요' });

  const code = String((req.body && req.body.code) || '').trim().toUpperCase();
  if (!code) return res.status(400).json({ error: '코드를 입력해 주세요.' });

  const { data, error } = await db
    .from('students')
    .select('id, code')
    .eq('code', code)
    .maybeSingle();

  if (error) return res.status(500).json({ error: '서버 오류: ' + error.message });
  if (!data) return res.status(404).json({ error: '없는 코드예요. 선생님께 확인해 주세요.' });

  res.status(200).json({ student: data });
};
