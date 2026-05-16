import { z } from 'zod';

// Схема для создания задачи (POST) - создание новой задачи
export const createTaskSchema = z.object({
  // title: строка, не пустая, не длиннее 200 символов
  title: z.string().min(1).max(200),
  // description: опционально, но если есть - макс. 1000 символов
  description: z.string().max(1000).optional(),
  // status: только одно из трёх значений, по умолчанию 'todo'
  status: z.enum(['todo', 'in_progress', 'done']).default('todo'),
  // priority: только low/medium/high, по умолчанию 'medium'
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
});

// Схема для обновления задачи (PATCH)
// .partial() делает все поля необязательными (можно менять только одно)
export const updateTaskSchema = createTaskSchema.partial();

// Схема для параметров пути 
// Проверяет, что id - строка из цифр 
export const taskParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, 'ID должен быть числом'),
});

// Схема для query-параметров 
export const taskQuerySchema = z.object({
  //// Фильтры - опциональны
  status: z.enum(['todo', 'in_progress', 'done']).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  // page и limit приходят как строки из URL, превращает их в числа
  // .default('1') - значение по умолчанию, если параметр не указан
  page: z.string().transform(Number).default('1'), // превращает строку в число
  limit: z.string().transform(Number).default('20'),
});