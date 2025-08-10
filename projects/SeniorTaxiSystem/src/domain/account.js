// 此檔案用於放置帳號相關的業務邏輯

export function validateAccountForm(data) {
  // 檢查必填欄位
  const requiredFields = ['username', 'password', 'name', 'email'];
  for (const field of requiredFields) {
    if (!data[field]) return false;
  }
  return true;
}
