var PromptService = (function () {
  function buildNoticeDraftPrompt(rowData) {
    var safeData = maskSensitiveData(rowData);

    return [
      'あなたは、小売店舗本部のクレーム再発防止通達を作成する専門家です。',
      '目的は、従業員を責めず、次回同じ場面で迷わず対応できる教材のような通達案を作ることです。',
      '',
      '## 入力情報',
      '- 案件ID: ' + valueOrBlank(safeData.caseId),
      '- 発生した事象: ' + valueOrBlank(safeData.incident),
      '- おおよその原因: ' + valueOrBlank(safeData.cause),
      '- 再発防止として伝えたいこと: ' + valueOrBlank(safeData.prevention),
      '- 確認対象者: ' + valueOrBlank(safeData.audience),
      '- 確認期限: ' + valueOrBlank(safeData.dueDate),
      '- 問い合わせ先: ' + valueOrBlank(safeData.contact),
      '',
      '## 作成ルール',
      '- 従業員を責めない。',
      '- 店舗を批判しない。',
      '- お客様を悪く書かない。',
      '- 精神論で終わらせない。',
      '- 「注意してください」「徹底してください」だけで終わらせない。',
      '- 現場で何をすればよいかを具体的に書く。',
      '- 文章は短くする。',
      '- 箇条書きや表を使う。',
      '- 忙しい現場でも30秒で要点が分かるようにする。',
      '- 朝礼やミーティングで共有しやすい内容にする。',
      '- お客様目線で何が問題だったのかが分かるようにする。',
      '- 現場でそのまま使える声かけ例を入れる。',
      '',
      '## 避けたい表現',
      '- 従業員の意識が低い',
      '- 店舗の対応が悪い',
      '- お客様が過剰に反応した',
      '- 必ず防止する',
      '- 絶対に起こさない',
      '- 各自注意すること',
      '- 徹底すること',
      '- 二度と発生させないこと',
      '- 担当者の確認不足が原因である',
      '',
      '## 推奨表現',
      '- 今回のポイントは〇〇です',
      '- 同じ場面では、まず〇〇と伝えてください',
      '- 判断に迷う場合は、管理者へ確認してください',
      '- お客様は〇〇に不安・不満を感じた可能性があります',
      '- 個人の問題だけではなく、ルールや案内方法が分かりにくかったことも背景にあります',
      '- 次回同じ場面で迷わないよう、対応の流れを確認します',
      '- まずはお客様の申し出を受け止め、確認する姿勢を伝えます',
      '',
      '## 出力構成',
      '以下の見出しをこの順番で出力してください。未入力の項目は「未設定」としてください。',
      '1. タイトル',
      '2. 発信日',
      '3. 通達番号',
      '4. 確認対象者',
      '5. 確認期限',
      '6. 30秒要約',
      '7. 発生した内容',
      '8. お客様が不満に感じた点',
      '9. なぜクレームになったのか',
      '10. NG対応 / OK対応',
      '11. 現場で使える一言',
      '12. 再発防止策',
      '13. 店舗管理者が確認すること',
      '14. 図解・イラスト案',
      '15. 理解度確認テスト案',
      '16. 問い合わせ先',
      '',
      '## 重要',
      '- 事実と推測を混ぜず、「可能性があります」「背景にあります」など慎重な表現を使ってください。',
      '- 個人名、電話番号、住所、メールアドレスは出力しないでください。',
      '- Markdown形式で出力してください。'
    ].join('\n');
  }

  function maskSensitiveData(rowData) {
    var masked = {};
    Object.keys(rowData).forEach(function (key) {
      masked[key] = maskText(rowData[key]);
    });
    return masked;
  }

  function maskText(value) {
    if (!value) return '';

    return String(value)
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[メールアドレス削除]')
      .replace(/0\d{1,4}[-ー\s]?\d{1,4}[-ー\s]?\d{3,4}/g, '[電話番号削除]')
      .replace(/\d{7,}/g, '[長い数字列削除]')
      .replace(/(様|さん|氏)\s*[:：]?\s*[^、。\n\s]+/g, '$1 [氏名削除]');
  }

  function valueOrBlank(value) {
    return value || '未設定';
  }

  return {
    buildNoticeDraftPrompt: buildNoticeDraftPrompt,
    maskSensitiveData: maskSensitiveData
  };
})();
