const SHEET_NAME = '成績';

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: 'Vocabulary quiz receiver is ready.' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const payload = JSON.parse(e.postData.contents || '{}');
    const sheet = getResultSheet_();
    sheet.appendRow([
      new Date(),
      payload.name || '',
      payload.quizDate || '',
      payload.durationText || '',
      payload.durationSeconds || 0,
      payload.score || 0,
      payload.correctCount || 0,
      payload.totalQuestions || 200,
      payload.wrongCount || 0,
      payload.wrongSummary || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function getResultSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      '送出時間',
      '姓名',
      '測驗日期',
      '花費時間',
      '秒數',
      '分數',
      '答對題數',
      '總題數',
      '答錯題數',
      '錯題摘要'
    ]);
    sheet.setFrozenRows(1);
  }

  return sheet;
}
