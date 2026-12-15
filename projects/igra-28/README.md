# 28 дней · игра (PWA)

Мобильное веб-приложение: ставится на экран телефона иконкой. 28 дверей, каждая открывается в свой день.
В каждом дне: задание «внутри» (15 мин) и ход «в материи» (5 мин). Вкладки: Игра, Цели (6 сфер × материя/внутри, 4 шага, минимум в день), Копилка.

- Тексты: `web/data.js`
- Логика: `web/app.js`, вид: `web/index.html`
- Данные хранятся в телефоне (localStorage).
- Проверка всех дверей: открыть с `?all`.
- Страница в Claude: `python3 build_artifact.py` → `artifact.html`

## Публикация на Vercel (своя ссылка, без Claude)
Vercel → Add New → Project → Import `yuliyaboss/yb` → Root Directory: `projects/igra-28/web` → Framework: Other → Deploy.
Ветка с кодом: `claude/hopeful-ritchie-rk0mm2` (или после слияния — main).
