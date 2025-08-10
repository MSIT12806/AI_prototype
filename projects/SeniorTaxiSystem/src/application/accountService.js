// 此檔案用於放置帳號申請、異動、註銷等應用層服務

export function submitAccountApplication(formData) {
  // 模擬送出帳號申請表單
  // 實際應用可呼叫 API 或 mock service
  return Promise.resolve({ success: true, submittedAt: new Date() });
}
