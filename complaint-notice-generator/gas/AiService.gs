var AiService = (function () {
  var DEFAULT_MODEL = 'gpt-4.1-mini';
  var RESPONSES_API_URL = 'https://api.openai.com/v1/responses';

  function generateText(prompt) {
    var scriptProperties = PropertiesService.getScriptProperties();
    var apiKey = scriptProperties.getProperty('OPENAI_API_KEY');
    var model = scriptProperties.getProperty('OPENAI_MODEL') || DEFAULT_MODEL;

    if (!apiKey) {
      throw new Error('OPENAI_API_KEY が未設定です。Apps Script のスクリプトプロパティに API キーを設定してください。');
    }

    var payload = {
      model: model,
      input: prompt,
      temperature: 0.2
    };

    var response = UrlFetchApp.fetch(RESPONSES_API_URL, {
      method: 'post',
      contentType: 'application/json',
      headers: {
        Authorization: 'Bearer ' + apiKey
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    var statusCode = response.getResponseCode();
    var responseText = response.getContentText();

    if (statusCode < 200 || statusCode >= 300) {
      throw new Error('AI API の呼び出しに失敗しました。ステータスコード: ' + statusCode);
    }

    var json = JSON.parse(responseText);
    var text = extractOutputText(json);

    if (!text) {
      throw new Error('AI API から通達案の本文を取得できませんでした。');
    }

    return text;
  }

  function extractOutputText(json) {
    if (json.output_text) {
      return json.output_text;
    }

    if (!json.output || !json.output.length) {
      return '';
    }

    var chunks = [];
    json.output.forEach(function (item) {
      if (!item.content) return;
      item.content.forEach(function (content) {
        if (content.type === 'output_text' && content.text) {
          chunks.push(content.text);
        }
      });
    });

    return chunks.join('\n').trim();
  }

  return {
    generateText: generateText
  };
})();
