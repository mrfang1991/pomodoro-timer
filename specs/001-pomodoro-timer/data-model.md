# Data Model: 番茄钟时间管理系统

**Date**: 2025-12-14  
**Feature**: 001-pomodoro-timer  
**Purpose**: 定义系统核心数据实体、关系、验证规则和状态转换

## 实体概览

系统包含 5 个核心实体:

1. **TimerSession** - 计时会话(运行时状态,不持久化)
2. **TaskRecord** - 任务记录(历史数据,持久化)
3. **UserSettings** - 用户设置(持久化)
4. **Tag** - 任务标签(P4,持久化)
5. **ErrorLog** - 错误日志(持久化)

---

## 1. TimerSession (计时会话)

**描述**: 代表一次正在进行或暂停的计时过程,仅存在于内存和临时存储中。

### 字段定义

| 字段 | 类型 | 必填 | 说明 | 验证规则 |
|------|------|------|------|---------|
| `id` | string | ✅ | 会话唯一标识(UUID v4) | 36 字符,UUID 格式 |
| `startTime` | number | ✅ | 开始时间戳(performance.now()) | ≥0,微秒精度 |
| `duration` | number | ✅ | 设定时长(毫秒) | 60000~10800000 (1分钟~3小时) |
| `elapsed` | number | ✅ | 已经过时长(毫秒) | 0~duration |
| `remaining` | number | ✅ | 剩余时长(毫秒) | 0~duration |
| `state` | TimerState | ✅ | 计时器状态 | idle/running/paused/completed/cancelled |
| `tagId` | string? | ❌ | 关联标签ID | 36 字符,UUID 格式(P4) |
| `backgroundTime` | number? | ❌ | 进入后台时间戳(Date.now()) | ≥0,毫秒时间戳 |

### TimerState 枚举

```typescript
enum TimerState {
  IDLE = 'idle',           // 初始状态,未开始
  RUNNING = 'running',     // 运行中
  PAUSED = 'paused',       // 已暂停
  COMPLETED = 'completed', // 已完成(时间到)
  CANCELLED = 'cancelled'  // 已取消(用户主动取消)
}
```

### 状态转换图

```
  ┌─────────┐
  │  IDLE   │ 初始状态
  └────┬────┘
       │ start()
       ▼
  ┌─────────┐
  │ RUNNING │ 运行中
  └─┬───┬───┘
    │   │
    │   │ pause()
    │   ▼
    │  ┌─────────┐
    │  │ PAUSED  │ 暂停中
    │  └────┬────┘
    │       │ resume()
    │       └───────┐
    │               │
    │ cancel()      │
    ├───────────────┤
    │               │
    ▼               ▼
  ┌─────────┐   ┌──────────┐
  │CANCELLED│   │COMPLETED │ 终态
  └─────────┘   └──────────┘
```

### 业务规则

1. **唯一性**: 同一时间只能存在一个非终态(IDLE/RUNNING/PAUSED)的会话
2. **持久化**: 仅在 RUNNING/PAUSED 状态时持久化到 `timer-state` 存储键
3. **清理**: 进入 COMPLETED/CANCELLED 终态后,清除 `timer-state` 存储
4. **计时精度**: 使用 `performance.now()` 计算 `elapsed`,误差 ≤100ms
5. **后台处理**: 进入后台时记录 `backgroundTime`,恢复时补偿时间

### TypeScript 类型定义

```typescript
interface TimerSession {
  id: string;
  startTime: number;
  duration: number;
  elapsed: number;
  remaining: number;
  state: TimerState;
  tagId?: string;
  backgroundTime?: number;
}
```

### JSON Schema

参见: [contracts/timer-state.schema.json](./contracts/timer-state.schema.json)

---

## 2. TaskRecord (任务记录)

**描述**: 代表一次已完成/已取消/已中断的计时任务,保存到历史记录中。

### 字段定义

| 字段 | 类型 | 必填 | 说明 | 验证规则 |
|------|------|------|------|---------|
| `id` | string | ✅ | 记录唯一标识(UUID v4) | 36 字符,UUID 格式 |
| `startTime` | number | ✅ | 开始时间戳(Date.now()) | ≥0,毫秒时间戳 |
| `endTime` | number | ✅ | 结束时间戳(Date.now()) | ≥startTime |
| `duration` | number | ✅ | 设定时长(毫秒) | 60000~10800000 |
| `actualDuration` | number | ✅ | 实际完成时长(毫秒) | 0~duration |
| `status` | TaskStatus | ✅ | 完成状态 | completed/cancelled/interrupted |
| `tagId` | string? | ❌ | 关联标签ID | 36 字符,UUID 格式(P4) |
| `createdAt` | number | ✅ | 创建时间戳(Date.now()) | ≥0,毫秒时间戳 |

### TaskStatus 枚举

```typescript
enum TaskStatus {
  COMPLETED = 'completed',     // 已完成(正常结束)
  CANCELLED = 'cancelled',     // 已取消(用户主动取消)
  INTERRUPTED = 'interrupted'  // 已中断(崩溃/强制关闭)
}
```

### 业务规则

1. **生成时机**: 
   - COMPLETED: 用户点击"完成任务"按钮
   - CANCELLED: 用户点击"取消"按钮
   - INTERRUPTED: 崩溃恢复时中断时长 ≥5分钟 或 用户选择"放弃"

2. **实际时长计算**:
   - COMPLETED: `actualDuration = duration` (完整计时)
   - CANCELLED: `actualDuration = elapsed` (取消时已用时长)
   - INTERRUPTED: `actualDuration = elapsed` (中断时已用时长)

3. **存储位置**: `task-history` 存储键,JSON 数组格式
4. **数量限制**: 最多保存 10000 条,超出后删除最旧记录
5. **排序**: 按 `createdAt` 降序(最新在前)

### TypeScript 类型定义

```typescript
interface TaskRecord {
  id: string;
  startTime: number;
  endTime: number;
  duration: number;
  actualDuration: number;
  status: TaskStatus;
  tagId?: string;
  createdAt: number;
}
```

### JSON Schema

参见: [contracts/task-record.schema.json](./contracts/task-record.schema.json)

---

## 3. UserSettings (用户设置)

**描述**: 用户个性化配置,影响计时器行为和提醒方式。

### 字段定义

| 字段 | 类型 | 必填 | 默认值 | 说明 | 验证规则 |
|------|------|------|--------|------|---------|
| `workDuration` | number | ✅ | 1500000 | 工作时长(毫秒,默认 25 分钟) | 60000~10800000 |
| `breakDuration` | number | ✅ | 300000 | 休息时长(毫秒,默认 5 分钟) | 60000~3600000 |
| `soundEnabled` | boolean | ✅ | true | 是否启用提醒音 | true/false |
| `soundType` | string | ✅ | 'bell-1' | 提醒音类型 | bell-1/bell-2/bell-3 |
| `vibrationEnabled` | boolean | ✅ | true | 是否启用振动(平台支持时) | true/false |
| `autoStartBreak` | boolean | ✅ | false | 工作结束后自动开始休息倒计时 | true/false |
| `theme` | string | ✅ | 'auto' | 主题模式 | auto/light/dark |
| `version` | number | ✅ | 1 | 设置版本号(用于迁移) | ≥1 |

### 业务规则

1. **初始化**: 首次启动时使用默认值创建设置
2. **持久化**: 自动保存到 `user-settings` 存储键
3. **验证**: 修改设置时验证范围,无效值回退到默认值
4. **平台差异**: 
   - H5: `vibrationEnabled` 强制为 `false`
   - 小程序/App: `vibrationEnabled` 可用

5. **版本迁移**: 
   - 加载时检查 `version` 字段
   - 低版本自动迁移到新版本结构
   - 示例: v1 → v2 添加 `theme` 字段

### TypeScript 类型定义

```typescript
interface UserSettings {
  workDuration: number;
  breakDuration: number;
  soundEnabled: boolean;
  soundType: 'bell-1' | 'bell-2' | 'bell-3';
  vibrationEnabled: boolean;
  autoStartBreak: boolean;
  theme: 'auto' | 'light' | 'dark';
  version: number;
}
```

### JSON Schema

参见: [contracts/user-settings.schema.json](./contracts/user-settings.schema.json)

---

## 4. Tag (任务标签) - P4

**描述**: 用户自定义标签,用于分类和统计任务。

### 字段定义

| 字段 | 类型 | 必填 | 说明 | 验证规则 |
|------|------|------|------|---------|
| `id` | string | ✅ | 标签唯一标识(UUID v4) | 36 字符,UUID 格式 |
| `name` | string | ✅ | 标签名称 | 1~20 字符,不能重复 |
| `color` | string? | ❌ | 标签颜色(HEX) | #RRGGBB 格式 |
| `icon` | string? | ❌ | 图标名称(可选) | 预定义图标库 |
| `createdAt` | number | ✅ | 创建时间戳(Date.now()) | ≥0,毫秒时间戳 |
| `usageCount` | number | ✅ | 使用次数(关联任务数) | ≥0 |

### 业务规则

1. **唯一性**: `name` 字段唯一,不允许重复标签名
2. **软删除**: 删除标签时不删除关联的 TaskRecord,标签字段保留
3. **使用统计**: 每次创建关联该标签的 TaskRecord 时,`usageCount++`
4. **排序**: 按 `usageCount` 降序 + `createdAt` 降序
5. **存储位置**: `task-tags` 存储键,JSON 数组格式
6. **数量限制**: 最多 50 个标签

### TypeScript 类型定义

```typescript
interface Tag {
  id: string;
  name: string;
  color?: string;
  icon?: string;
  createdAt: number;
  usageCount: number;
}
```

### JSON Schema

参见: [contracts/tag.schema.json](./contracts/tag.schema.json)

---

## 5. ErrorLog (错误日志)

**描述**: 记录应用运行时关键错误,用于问题诊断。

### 字段定义

| 字段 | 类型 | 必填 | 说明 | 验证规则 |
|------|------|------|------|---------|
| `id` | string | ✅ | 日志唯一标识(UUID v4) | 36 字符,UUID 格式 |
| `timestamp` | number | ✅ | 错误发生时间(Date.now()) | ≥0,毫秒时间戳 |
| `level` | string | ✅ | 日志级别 | error/warn |
| `category` | string | ✅ | 错误分类 | timer/storage/audio/notification |
| `message` | string | ✅ | 错误消息 | 1~500 字符 |
| `stack` | string? | ❌ | 堆栈跟踪 | 原始堆栈字符串 |
| `context` | object? | ❌ | 上下文信息(JSON) | 任意 JSON 对象 |

### 业务规则

1. **存储位置**: `error-logs` 存储键,JSON 数组格式
2. **数量限制**: 最多 100 条,循环覆盖(FIFO)
3. **分类说明**:
   - `timer`: 计时器启动/停止失败
   - `storage`: 数据读写失败、JSON 解析错误
   - `audio`: 音频播放失败
   - `notification`: 通知发送失败

4. **导出格式**: 纯文本,每条日志包含:
   ```
   [ISO时间] [级别] [分类] 消息
   堆栈跟踪
   上下文: {JSON}
   ```

### TypeScript 类型定义

```typescript
interface ErrorLog {
  id: string;
  timestamp: number;
  level: 'error' | 'warn';
  category: 'timer' | 'storage' | 'audio' | 'notification';
  message: string;
  stack?: string;
  context?: Record<string, any>;
}
```

### JSON Schema

参见: [contracts/error-log.schema.json](./contracts/error-log.schema.json)

---

## 实体关系图

```
┌─────────────────┐
│  UserSettings   │ 全局单例
└─────────────────┘

┌─────────────────┐
│  TimerSession   │ 运行时状态(最多1个活跃)
│  (不持久化)     │
└────────┬────────┘
         │ 完成/取消/中断
         │ 生成
         ▼
    ┌─────────────────┐      ┌─────────────┐
    │   TaskRecord    │ N:1  │     Tag     │ (P4)
    │  (持久化历史)    │─────▶│  (P4功能)   │
    └─────────────────┘      └─────────────┘
                              1 Tag : N TaskRecord

┌─────────────────┐
│   ErrorLog      │ 独立存储
│  (循环队列)     │
└─────────────────┘
```

**关系说明**:
- TimerSession → TaskRecord: 一对一生成(会话结束时)
- TaskRecord → Tag: 多对一关联(可选,P4)
- UserSettings: 全局单例,影响所有会话
- ErrorLog: 独立记录,不关联其他实体

---

## 数据迁移策略

### 版本升级路径

**V1.0 → V1.1** (添加 Tag 功能):
```typescript
function migrateV1ToV1_1() {
  // TaskRecord 添加可选字段 tagId
  const history = getTaskHistory();
  history.forEach(record => {
    if (!record.hasOwnProperty('tagId')) {
      record.tagId = undefined; // 显式添加
    }
  });
  saveTaskHistory(history);
}
```

**UserSettings 版本迁移**:
```typescript
function migrateSettings(saved: any): UserSettings {
  const version = saved.version || 1;
  
  if (version < 2) {
    // v1 → v2: 添加 theme 字段
    saved.theme = 'auto';
    saved.version = 2;
  }
  
  // 未来版本迁移...
  
  return saved as UserSettings;
}
```

### 数据导入/导出格式

**导出格式**: JSON 文件,包含所有数据
```json
{
  "version": "1.0",
  "exportTime": 1702540800000,
  "data": {
    "settings": { /* UserSettings */ },
    "history": [ /* TaskRecord[] */ ],
    "tags": [ /* Tag[] (P4) */ ]
  }
}
```

**导入验证**:
1. 检查 `version` 兼容性
2. 验证所有实体符合 JSON Schema
3. 去重(按 `id` 字段)
4. 合并或覆盖策略由用户选择

---

## 数据容量估算

| 实体 | 单条大小 | 数量上限 | 总容量 |
|------|---------|---------|--------|
| TimerSession | ~200 bytes | 1 | ~200 bytes |
| TaskRecord | ~150 bytes | 10000 | ~1.5 MB |
| UserSettings | ~300 bytes | 1 | ~300 bytes |
| Tag | ~100 bytes | 50 | ~5 KB |
| ErrorLog | ~500 bytes | 100 | ~50 KB |

**总计**: ~1.85 MB (JSON 序列化后 ~2.2 MB,符合小程序 10MB 限制)

---

## 数据完整性约束

### 引用完整性

1. **TaskRecord.tagId** → **Tag.id** (P4):
   - 外键约束:软关联,Tag 删除后 TaskRecord 保留 tagId
   - 显示逻辑:标签不存在时显示为"已删除标签"

### 唯一性约束

1. **TimerSession.id**: UUID v4 全局唯一
2. **TaskRecord.id**: UUID v4 全局唯一
3. **Tag.name**: 用户空间内唯一
4. **ErrorLog.id**: UUID v4 全局唯一

### 数据有效性约束

1. **时间范围**:
   - 所有时间戳 ≥0
   - endTime ≥ startTime
   - 0 ≤ actualDuration ≤ duration

2. **时长范围**:
   - 工作时长: 1分钟~3小时
   - 休息时长: 1分钟~1小时

3. **字符串长度**:
   - Tag.name: 1~20 字符
   - ErrorLog.message: 1~500 字符

---

## 存储键名汇总

| 存储键 | 实体 | 格式 | 持久化 |
|--------|------|------|--------|
| `timer-state` | TimerSession | JSON Object | 临时(运行时) |
| `task-history` | TaskRecord[] | JSON Array | 永久 |
| `user-settings` | UserSettings | JSON Object | 永久 |
| `task-tags` | Tag[] | JSON Array | 永久(P4) |
| `error-logs` | ErrorLog[] | JSON Array | 永久(循环) |

**命名规范**: kebab-case,语义化,避免冲突

