<p align="center">
  <img src="docs/repo/cover.png" alt="FPSgrader" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Windows-10%20%2F%2011-0078D6?style=for-the-badge&logo=windows&logoColor=white" alt="Windows">
  <a href="https://github.com/vadyabazhenov007-art/FPSgrader/releases/latest"><img src="https://img.shields.io/github/v/release/vadyabazhenov007-art/FPSgrader?style=for-the-badge&color=2f6bff" alt="Latest release"></a>
  <a href="https://github.com/vadyabazhenov007-art/FPSgrader/releases"><img src="https://img.shields.io/github/downloads/vadyabazhenov007-art/FPSgrader/total?style=for-the-badge&color=555" alt="Downloads"></a>
  <img src="https://img.shields.io/badge/Free-%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D0%BE-2f6bff?style=for-the-badge" alt="Free">
  <img src="https://img.shields.io/badge/Pro-lifetime-111111?style=for-the-badge" alt="Pro lifetime">
</p>

<p align="center">
  <b>Настройка и обслуживание Windows в одном окне</b><br>
  Безопасный и экспертный режимы · профили с откатом · игровой тюнинг
</p>

<p align="center">
  <a href="https://github.com/vadyabazhenov007-art/FPSgrader/releases/latest"><b>⬇ Скачать последнюю версию</b></a>
  &nbsp;·&nbsp;
  <a href="https://t.me/FPSgrader">Pro и поддержка</a>
</p>

---

## 🧭 Что это

**FPSgrader** — тёмная десктоп-утилита для Windows 10/11. Собирает в одном месте то, что обычно ищут по десяти программам: настройки системы, очистку, ремонт, автозагрузку и тонкую настройку популярных игр.

Всё, что делает приложение, **обратимо**: перед изменением создаётся профиль, откатить можно одной кнопкой.

| | |
|---|---|
| 🛡 **Безопасный режим** | по умолчанию — только проверенные настройки |
| ⚙️ **Экспертный режим** | открывает продвинутые и опасные функции, с предупреждением |
| 🎮 **Gameboost** | системные настройки для игр: Game Mode, Game DVR, HAGS и другое |
| 🕹 **Игровой тюнинг** | настройки самих игр: Rust, Dota 2 и CS2 |
| 🌐 **Сеть** | пинг, джиттер, потери пакетов и скорость DNS; смена DNS с откатом |
| 📊 **Оценка системы** | 7 параметров и понятные рекомендации |
| ♻️ **Профили** | история изменений и откат |
| 🔄 **Автообновление** | новая версия прямо в приложении |

---

## 🕹 Игровой тюнинг

Выбираете игру → указываете папку → отмечаете настройки или жмёте готовый пресет.

<table>
<tr>
<td width="50%" valign="top">

### 🦀 Rust · доступно
Настройки `cfg\client.cfg`: тени, трава, эффекты, детализация, сглаживание, задержка.

**Пресеты:** Лёгкая · Средняя · Максимальная

</td>
<td width="50%" valign="top">

### ⚔️ Dota 2 · доступно
Настройки `video.txt`: экран, качество, тени, эффекты, интерфейс, отклик.
Плюс рекомендация dota2-minify для максимального FPS.

**Пресеты:** Лёгкая · Средняя · Максимальная

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🎯 Counter-Strike 2 · доступно
Настройки `cs2_video.txt`: экран, качество, тени, эффекты, сглаживание, отклик.
**Пресеты:** Лёгкая · Средняя · Максимальная

</td>
<td width="50%" valign="top">

### 💾 Безопасность
Перед каждым изменением сохраняется копия конфига. «Вернуть настройки» откатывает всё.

</td>
</tr>
</table>

---

## 🌐 Сеть

Замер задержки до роутера и публичных серверов: средний пинг, джиттер и потери пакетов.
Отдельно — сравнение DNS-серверов и переключение на самый быстрый.

Смена DNS применяется к текущему адаптеру, прежние значения сохраняются: кнопка «Вернуть прежний DNS» откатывает всё.

---

## 🖼 Как это выглядит

<p align="center">
  <img src="docs/repo/home.png" alt="Главное меню FPSgrader" width="49%">
  <img src="docs/repo/screenshot.png" alt="Игровой тюнинг Dota 2" width="49%">
</p>

<p align="center"><sub>Главное меню с оценкой системы · игровой тюнинг Dota 2 с пресетами</sub></p>

## ⬇️ Установка

1. Скачайте **`FPSgrader-*-win-x64.zip`** со [страницы релизов](https://github.com/vadyabazhenov007-art/FPSgrader/releases/latest).
2. Распакуйте архив в удобную папку.
3. Запустите **`FPSgrader.exe`** и подтвердите запрос прав администратора.

> Программа работает без установки и без регистрации. Удаление — просто удалить папку.

<details>
<summary><b>Проверка контрольной суммы (необязательно)</b></summary>

В релизе рядом лежит `FPSgrader-*-win-x64.zip.sha256`. В PowerShell:

```powershell
Get-FileHash .\FPSgrader-1.5.1-win-x64.zip -Algorithm SHA256
```

Сравните с содержимым файла.
</details>

---

## 🔑 Free и Pro

<table>
<tr><th align="left">Free</th><th align="left">Pro · lifetime</th></tr>
<tr>
<td valign="top">

- безопасные функции
- пресет «Оптимальное»
- исправления, тест, профили
- игровой тюнинг (базовые пресеты)

</td>
<td valign="top">

- все продвинутые функции
- рубрики «Компоненты» и «Задачи»
- пресет «Максимум»
- полные игровые пресеты

</td>
</tr>
</table>

Как получить Pro:

1. Откройте `FPSgrader.exe` → **«Лицензия Pro»** → скопируйте **ID устройства**.
2. Напишите в [Telegram](https://t.me/FPSgrader).
3. Получите ключ и вставьте его в окно лицензии.

Ключ бессрочный, привязан к вашему ПК и проверяется офлайн.

---

## ℹ️ Об обновлениях

Приложение само проверяет новые версии — внизу слева появится кнопка **«Обновить»**, а в панели будет видно, что изменилось. Скачивание сверяется по SHA-256.

---

<p align="center">
  <a href="https://t.me/FPSgrader">Telegram</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/vadyabazhenov007-art/FPSgrader/releases/latest">Последний релиз</a>
</p>

<p align="center">
  <sub>Работает на Windows 10 и 11 · изменения обратимы · автор не несёт ответственности за последствия экспертных и опасных функций</sub>
</p>
