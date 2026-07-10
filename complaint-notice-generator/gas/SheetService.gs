var SheetService = (function () {
  var REQUIRED_HEADERS = [
    '発生した事象',
    'おおよその原因',
    '再発防止として伝えたいこと',
    'AI_通達案'
  ];

  function getSelectedDataRow(sheet) {
    var range = sheet.getActiveRange();
    if (!range) {
      throw new Error('対象行を選択してください。');
    }

    var row = range.getRow();
    if (row <= 1) {
      throw new Error('ヘッダー行ではなく、案件データの行を選択してください。');
    }

    return row;
  }

  function getHeaderMap(sheet) {
    var lastColumn = sheet.getLastColumn();
    if (lastColumn === 0) {
      throw new Error('シートにヘッダー行がありません。');
    }

    var headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
    var headerMap = {};

    headers.forEach(function (header, index) {
      if (header) {
        headerMap[String(header).trim()] = index + 1;
      }
    });

    REQUIRED_HEADERS.forEach(function (header) {
      if (!headerMap[header]) {
        throw new Error('必須列「' + header + '」が見つかりません。テンプレートの列名を確認してください。');
      }
    });

    return headerMap;
  }

  function getValueByHeader(sheet, row, headerName) {
    var headerMap = getHeaderMap(sheet);
    var column = headerMap[headerName];
    if (!column) {
      return '';
    }
    return sheet.getRange(row, column).getDisplayValue();
  }

  function writeValueByHeader(sheet, row, headerName, value) {
    var headerMap = getHeaderMap(sheet);
    var column = headerMap[headerName];
    if (!column) {
      throw new Error('出力列「' + headerName + '」が見つかりません。');
    }
    sheet.getRange(row, column).setValue(value);
  }

  function getNoticeInput(sheet, row) {
    return {
      caseId: getValueByHeader(sheet, row, '案件ID'),
      incident: getValueByHeader(sheet, row, '発生した事象'),
      cause: getValueByHeader(sheet, row, 'おおよその原因'),
      prevention: getValueByHeader(sheet, row, '再発防止として伝えたいこと'),
      audience: getValueByHeader(sheet, row, '確認対象者'),
      dueDate: getValueByHeader(sheet, row, '確認期限'),
      contact: getValueByHeader(sheet, row, '問い合わせ先')
    };
  }

  function validateNoticeInput(rowData) {
    var missing = [];
    if (!rowData.incident) missing.push('発生した事象');
    if (!rowData.cause) missing.push('おおよその原因');
    if (!rowData.prevention) missing.push('再発防止として伝えたいこと');

    if (missing.length > 0) {
      throw new Error('入力が不足しています: ' + missing.join('、'));
    }
  }

  return {
    getSelectedDataRow: getSelectedDataRow,
    getHeaderMap: getHeaderMap,
    getNoticeInput: getNoticeInput,
    validateNoticeInput: validateNoticeInput,
    writeValueByHeader: writeValueByHeader
  };
})();
