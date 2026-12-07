// test-telegram.js
const token = 'ВАШ_ТОКЕН_БОТА'; // Вставьте токен
const chatId = 'ВАШ_CHAT_ID';   // Вставьте ваш числовой ID

async function testTelegram() {
  console.log('Начинаю запрос...');
  
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: 'Тестовое сообщение из Node.js!',
      }),
    });

    const data = await response.json();
    
    if (data.ok) {
      console.log('✅ УСПЕХ! Сообщение отправлено. Проверьте Telegram.');
    } else {
      console.error('❌ ОШИБКА ОТ TELEGRAM:', data.description);
      console.error('Код ошибки:', data.error_code);
    }
  } catch (error) {
    console.error('❌ СЕТЕВАЯ ОШИБКА:', error.message);
  }
}

testTelegram();