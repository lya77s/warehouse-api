Warehouse API
REST API для учёта контейнеров и зон хранения.
Стек и технологии
Node.js + Express
Prisma ORM
PostgreSQL
TypeScript
Архитектура: Controller → Service → Repository

🚀 Функционал
Модели
Container
id
number
type
status
zoneId
arrivalTime

Zone
id
name
capacity
current_load
type

API Эндпоинты
| Метод | Эндпоинт          | Описание                    |
| ----- | ----------------- | --------------------------- |
| GET   | `/containers`     | Получить список контейнеров |
| POST  | `/containers`     | Создать контейнер           |
| PATCH | `/containers/:id` | Обновить статус контейнера  |


| Метод | Эндпоинт            | Описание                    |
| ----- | ------------------- | --------------------------- |
| GET   | `/zones`            | Получить список зон         |
| POST  | `/zones`            | Создать зону                |
| POST  | `/zones/:id/assign` | Разместить контейнер в зоне |


Бизнес-логика
При создании контейнера — current_load выбранной зоны увеличивается
При смене статуса на “shipped/dispatched/out” — контейнер “отгружается”:
current_load уменьшается
zoneId сбрасывается в null
При переполнении зоны — API возвращает
{ "message": "Zone Overloaded" }

📥 Установка и запуск
1. Клонировать проект
git clone <your-repo-url>
cd warehouse-api
2. Установить зависимости
npm install
3. Создать базу данных PostgreSQL
CREATE USER user WITH PASSWORD 'pass' CREATEDB;
CREATE DATABASE warehouse_db OWNER user;
4. Применить миграции
npx prisma migrate dev или npx prisma db push
5. Запустить сервер
npm run dev

API будет доступен на:
http://localhost:4000

🧪 Примеры запросов
Создать зону
curl -X POST http://localhost:4000/zones \
-H "Content-Type: application/json" \
-d '{"name":"A1","capacity":5,"type":"cold"}'

Создать контейнер
curl -X POST http://localhost:4000/containers \
-H "Content-Type: application/json" \
-d '{"number":"CNT-001","type":"20ft","zoneId":1}'

Обновить статус контейнера
curl -X PATCH http://localhost:4000/containers/1 \
-H "Content-Type: application/json" \
-d '{"status":"shipped"}'

Назначить контейнер в зону
curl -X POST http://localhost:4000/zones/2/assign \
-H "Content-Type: application/json" \
-d '{"containerId":1}'

src/
 ├── controllers/
 │     ├── containers.controller.ts
 │     └── zones.controller.ts
 ├── services/
 │     ├── containers.service.ts
 │     └── zones.service.ts
 ├── repositories/
 │     ├── containers.repository.ts
 │     └── zones.repository.ts
 ├── utils/
 ├── app.ts
 └── server.ts

prisma/
 ├── schema.prisma
 └── migrations/

.env.example
package.json
tsconfig.json
README.md
