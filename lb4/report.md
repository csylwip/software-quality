# Лабораторна робота №4

## Тестування HTTP API за допомогою Postman

**Виконав:** Волик Денис Григорович
**Група:** 6.1214-c2
**Дата виконання:** 13.11.2026

## Test Object

Postman Echo, `https://postman-echo.com`.

## Collection

`Lab 4 - API Testing`. Змінна колекції `baseUrl` містить адресу сервісу.

| Request | Тестові дані | Очікувана відповідь |
|---|---|---|
| GET `/get` | `name=Denys`, `role=student` | HTTP 200, JSON, обидва параметри в `args` |
| POST `/post` | `{"product":"Backpack","quantity":2}` | HTTP 200, `product` і числове `quantity` у `data` |
| GET `/status/404` | Без параметрів | HTTP 404 і `{"status":404}` у тілі |

## Загальний результат

Середовище Windows, Node.js v26.13.1, npm 11.20.0. Колекцію запущено в Newman проти `https://postman-echo.com` командою `npx --yes newman run lb4/Lab4.postman_collection.json`.

| Запит | Пройшли | Не пройшли | HTTP | Час, мс | Дані відповіді |
|---|---:|---:|---:|---:|---|
| 01 GET with Params | 4 | 0 | 200 | 292 | `{"name":"Denys","role":"student"}` |
| 02 POST JSON | 5 | 0 | 200 | 163 | `{"product":"Backpack","quantity":2}` |
| 03 Negative - 404 | 2 | 0 | 404 | 158 | `{"status":404}` |

Newman виконав 3 запити без помилок. Пройшли всі 11 перевірок.

## Експеримент

Під час локальної перевірки очікування для ролі тимчасово змінив на `teacher`. Три перевірки пройшли, а перевірка ролі завершилася помилкою, бо в підготовленій відповіді було `student`. У колекції залишено очікування `student`. Для повторного запуску з доступом до Postman Echo використовується `npx --yes newman run lb4/Lab4.postman_collection.json`.

## Висновок

Postman Echo повернув очікувані параметри GET-запиту, дані POST-запиту та статус HTTP 404 із відповідним полем у тілі відповіді.
