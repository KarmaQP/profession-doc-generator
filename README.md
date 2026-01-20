# Vue 3 Profession DOCX Generator

Тестовое приложение на **Vue 3**, позволяющее пользователю выбрать профессию, отметить навыки, добавить собственное описание и сгенерировать **Word (.docx) документ** с выбранной информацией.
Backend отсутствует — генерация документа происходит полностью на стороне клиента.

---

## Функциональность

- Выбор профессии из выпадающего списка
- Динамическое отображение навыков (checkbox) в зависимости от профессии
- Возможность добавить собственный навык / описание
- Минимальная валидация формы (кнопка неактивна, пока профессия не выбрана)
- Генерация и автоматическое скачивание Word-документа

---

## Стек

### Frontend

- **Vue 3**
- **Vite** — сборщик
- **Pinia** — управление состоянием
- **Bootstrap 5** — стили
- **Font Awesome** — иконки

### Генерация документов

- **docx** — создание Word-документов
- **file-saver** — скачивание файлов в браузере

---

## Структура проекта

```
src/
├─ main.js
├─ App.vue
├─ assets/
│  └─ main.css
├─ stores/
│  └─ professionStore.js
├─ components/
│  └─ ProfessionForm.vue
├─ utils/
│  └─ generateDocx.js
```

---

## Project setup

```
npm install
```

### Compiles and hot-reloads for development

```
npm run serve
```

### Compiles and minifies for production

```
npm run build
```
