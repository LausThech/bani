'use client';
import { useState } from 'react';

interface OrderFormProps {
  model?: string;
}

export default function OrderForm({ model }: OrderFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [accepted, setAccepted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Проверяем согласие СОВРЕМЕННО, до установки loading
    if (!accepted) {
      setError('Нужно согласиться с обработкой персональных данных');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      comment: formData.get('comment'),
      model: model || formData.get('model'),
    };

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
        (e.target as HTMLFormElement).reset();
        setAccepted(false);
      } else {
        const err = await res.json().catch(() => ({}));
        setError(err.error || 'Ошибка отправки. Пожалуйста, попробуйте позже.');
      }
    } catch {
      setError('Ошибка соединения с сервером.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-2xl font-bold text-green-600 mb-2">Заявка отправлена!</h3>
        <p className="text-stone-600">Мы свяжемся с вами в ближайшее время.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {model && (
        <input type="hidden" name="model" value={model} />
      )}
      <div>
        <label className="block text-sm font-medium text-stone-700 mb-2">Ваше имя</label>
        <input
          type="text"
          name="name"
          required
          className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
          placeholder="Иван Иванов"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-stone-700 mb-2">Телефон</label>
        <input
          type="tel"
          name="phone"
          required
          className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
          placeholder="+7 (999) 123-45-67"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-stone-700 mb-2">Комментарий (необязательно)</label>
        <textarea
          name="comment"
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all resize-none"
          placeholder="Интересует модель «Лофт»..."
        ></textarea>
      </div>

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="agree"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="mt-1 rounded border-stone-300 text-amber-500 focus:ring-amber-500"
        />
        <label htmlFor="agree" className="text-sm text-stone-600 leading-6 cursor-pointer">
          Я согласен с <a href="/policy" className="text-[#a47745] hover:underline">политикой конфиденциальности</a> и <a href="/terms" className="text-[#a47745] hover:underline">пользовательским соглашением</a>
        </label>
      </div>

      {error && <p className="text-red-500 text-sm text-center">{error}</p>}

      <button
        type="submit"
        disabled={loading || !accepted}
        className="w-full bg-stone-900 hover:bg-black text-white font-bold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Отправка...' : 'Отправить заявку'}
      </button>
    </form>
  );
}

