# DDD 開發準則


- 所有程式碼應放在其對應專案資料夾（如 `projects/專案名稱`）的 `src` 資料夾中，並依分層原則管理。
- 所有業務邏輯必須實作於 `src/domain` 或 `src/application` 層，並以物件或服務方式表達。
- UI 元件（`src/presentation`）僅負責畫面渲染與事件綁定，不直接處理業務邏輯。
- 業務邏輯與 UI 完全解耦，UI 只透過 props 或 hooks 呼叫 domain/application 層的功能。
- 模擬資料、mock service 也應遵守分層原則。