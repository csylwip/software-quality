# Лабораторна робота №5

## Інтеграційне тестування компонентів та зовнішніх систем

**Виконав:** Волик Денис Григорович

**Група:** 6.1214-c2

**Дата виконання:** 12.11.2026

## 1. Component Integration Testing

Test Object `CartService` та `calculateDiscount()` із `shop-utils.js`.

| Сценарій | Тестові дані | Expected Result | Actual Result | Result |
|---|---|---|---|---|
| Знижка на кошик | Два товари по 100 і 200, по 1 одиниці, знижка 10% | `270` | `270` | Pass |
| Недопустима знижка | Товар за 100, знижка 110% | `Discount must be between 0 and 100` | `Discount must be between 0 and 100` | Pass |

`CartService` передає суму кошика та відсоток у справжню функцію `calculateDiscount()`. У другому сценарії помилка доходить до коду, який викликав `getFinalTotal()`.

## 2. System Integration Testing

Test Object `ExternalEchoGateway` та Postman Echo.

Test Data `orderId = ORD-001`, `total = 270`. Gateway відправляє GET `/get` з цими параметрами.

### Expected Result

```json
{
  "orderId": "ORD-001",
  "total": 270
}
```

### Actual Result

Postman Echo повернув передані параметри. Vitest підтвердив, що `ExternalEchoGateway` повернув об’єкт `{ orderId: "ORD-001", total: 270 }`. Результат системного тесту Pass.

## Результати тестування

| Група тестів | Виконано | Пройшли | Не пройшли |
|---|---:|---:|---:|
| Unit | 22 | 22 | 0 |
| Component Integration | 2 | 2 | 0 |
| System Integration | 1 | 1 | 0 |
| Усього | 25 | 25 | 0 |

Середовище Windows, Node.js v26.13.1, npm 11.20.0. Після встановлення залежностей командою `npm.cmd ci` повний набір тестів запущено командою `npx.cmd --no-install vitest run` у `lb5/`.

## Висновок

Unit Tests перевіряють окремі функції. Component Integration Tests перевіряють розрахунок і передавання помилки між компонентами. System Integration Test також залежить від доступу до зовнішнього сервісу.