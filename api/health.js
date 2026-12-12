module.exports = async (req, res) => {
  const result = {
    SUPABASE_URL: !!process.env.SUPABASE_URL,
    SUPABASE_SECRET_KEY: !!process.env.SUPABASE_SECRET_KEY,
    db: '확인 안 됨'
  };
  try {
    const db = require('./_supabase');
    const { count, error } = await db.from('students').select('*', { count: 'exact', head: true });
    result.db = error ? '오류: ' + error.message : '연결 성공 (학생 ' + count + '명)';
  } catch (e) {
    result.db = '오류: ' + e.message;
  }
  res.status(200).json(result);
};
