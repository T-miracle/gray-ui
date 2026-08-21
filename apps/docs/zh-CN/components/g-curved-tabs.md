# GCurvedTabs 弧形双标签

<ComponentIframeDemo
  label="GCurvedTabs 示例"
  :examples="[
    { id: 'vue2', name: 'Vue 2', src: '/demos/g-curved-tabs/vue2.html' },
    { id: 'vue3', name: 'Vue 3', src: '/demos/g-curved-tabs/vue3.html' },
    { id: 'react', name: 'React', src: '/demos/g-curved-tabs/react.html' }
  ]"
/>

## 安装

<FrameworkContent framework="vue2">

应用入口先加载 token：

```ts
import '@gray-ui/tokens/css';
```

从 `@gray-ui/vue2` 导入组件。

</FrameworkContent>

<FrameworkContent framework="vue3">

应用入口先加载 token：

```ts
import '@gray-ui/tokens/css';
```

从 `@gray-ui/vue3` 导入组件。

</FrameworkContent>

<FrameworkContent framework="react">

应用入口先加载 token：

```ts
import '@gray-ui/tokens/css';
```

从 `@gray-ui/react` 导入组件。

</FrameworkContent>

## API

<FrameworkContent framework="vue2">

| 参数                 | 类型                      | 说明                                         |
| -------------------- | ------------------------- | -------------------------------------------- |
| `value` / `input`    | `string`                  | 选中项的 `value`。                           |
| `tabs`               | `GCurvedTabItems`         | 必须恰好两个 `{ value, label, disabled? }`。 |
| `transitionDuration` | `Number`                  | 总动画时长（毫秒），默认 `500`。             |
| `ariaLabel`          | `String`                  | Tab 列表的无障碍名称。                       |
| `change`             | `(value: string) => void` | 点击后立即通知目标值。                       |

</FrameworkContent>

<FrameworkContent framework="vue3">

| 参数                               | 类型                      | 说明                                         |
| ---------------------------------- | ------------------------- | -------------------------------------------- |
| `modelValue` / `update:modelValue` | `string`                  | 选中项的 `value`。                           |
| `tabs`                             | `GCurvedTabItems`         | 必须恰好两个 `{ value, label, disabled? }`。 |
| `transitionDuration`               | `number`                  | 总动画时长（毫秒），默认 `500`。             |
| `ariaLabel`                        | `string`                  | Tab 列表的无障碍名称。                       |
| `change`                           | `(value: string) => void` | 点击后立即通知目标值。                       |

</FrameworkContent>

<FrameworkContent framework="react">

| 参数                 | 类型                      | 说明                                         |
| -------------------- | ------------------------- | -------------------------------------------- |
| `value`              | `string`                  | 选中项的 `value`。                           |
| `tabs`               | `GCurvedTabItems`         | 必须恰好两个 `{ value, label, disabled? }`。 |
| `transitionDuration` | `number`                  | 总动画时长（毫秒），默认 `500`。             |
| `aria-label`         | `string`                  | Tab 列表的无障碍名称。                       |
| `onChange`           | `(value: string) => void` | 点击后立即通知目标值。                       |

</FrameworkContent>

`GCurvedTabs` 是固定双标签组件。激活另一项时，先同步收拢为同色、直角的中间态，再展开为新的弧形选中项；指示条会立即移动。容器默认透明，外圆弧由选中 Tab 自身绘制，不依赖父级背景色。

## 无障碍

组件使用原生 `button` 和 `tablist/tab` 语义；选中项为 roving tab stop。可用 `Tab` 和 `Enter` 激活，左右方向键切换到相邻标签。禁用项不可激活。

## 限制

该组件的圆弧几何结构仅支持两个标签。需要常规、多标签、胶囊或分段样式时，应使用未来独立的 Tab 组件，而不是扩展本组件的布局。
