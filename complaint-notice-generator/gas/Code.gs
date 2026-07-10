/*****
 * クレーム再発防止通達 作成支援システム
 * Entry point for Google Apps Script.
 *****/

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('通達作成')
    .addItem('通達案を生成', 'generateNoticeDraftForSelectedRow')
    .addToUi();
}

function generateNoticeDraftForSelectedRow() {
  var ui = SpreadsheetApp.getUi();

  try {
    var sheet = SpreadsheetApp.getActiveSheet();
    var row = SheetService.getSelectedDataRow(sheet);
    var rowData = SheetService.getNoticeInput(sheet, row);
    SheetService.validateNoticeInput(rowData);

    var prompt = PromptService.buildNoticeDraftPrompt(rowData);
    var noticeDraft = AiService.generateText(prompt);

    SheetService.writeValueByHeader(sheet, row, 'AI_通達案', noticeDraft);
    ui.alert('通達案を生成しました。AI_通達案列を確認してください。');
  } catch (error) {
    ui.alert('通達案の生成に失敗しました。\n\n' + error.message);
  }
}
