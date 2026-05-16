// Базовый класс для всех  ошибок
// Чтобы потом в error handler можно было проверить
export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // это «ожидаемая» ошибка, а не баг
  }
}

// Ошибка валидации (400) - клиент прислал неверные данные
export class ValidationError extends AppError {
  constructor(message) {
    super(message, 400);
  }
}

// Не найдено (404) - задача с таким id не существует
export class NotFoundError extends AppError {
  constructor(message = 'Не найдено') {
    super(message, 404);
  }
}

// Конфликт (409) - например, задача с таким title уже есть 
export class ConflictError extends AppError {
  constructor(message) {
    super(message, 409);
  }
}