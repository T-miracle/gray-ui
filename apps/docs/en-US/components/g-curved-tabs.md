# GCurvedTabs

<ComponentIframeDemo
  label="GCurvedTabs demo"
  :examples="[
    { id: 'vue2', name: 'Vue 2', src: '/demos/g-curved-tabs/vue2.html' },
    { id: 'vue3', name: 'Vue 3', src: '/demos/g-curved-tabs/vue3.html' },
    { id: 'react', name: 'React', src: '/demos/g-curved-tabs/react.html' }
  ]"
/>

## Installation

<FrameworkContent framework="vue2">

Load tokens once at the application entry:

```ts
import '@gray-ui/tokens/css';
```

Import the component from `@gray-ui/vue2`.

</FrameworkContent>

<FrameworkContent framework="vue3">

Load tokens once at the application entry:

```ts
import '@gray-ui/tokens/css';
```

Import the component from `@gray-ui/vue3`.

</FrameworkContent>

<FrameworkContent framework="react">

Load tokens once at the application entry:

```ts
import '@gray-ui/tokens/css';
```

Import the component from `@gray-ui/react`.

</FrameworkContent>

## API

<FrameworkContent framework="vue2">

| Property             | Type                      | Description                                                   |
| -------------------- | ------------------------- | ------------------------------------------------------------- |
| `value` / `input`    | `string`                  | The selected tab `value`.                                     |
| `tabs`               | `GCurvedTabItems`         | Exactly two `{ value, label, disabled? }` items.              |
| `transitionDuration` | `Number`                  | Total transition duration in milliseconds. Defaults to `500`. |
| `ariaLabel`          | `String`                  | Accessible name for the tab list.                             |
| `change`             | `(value: string) => void` | Reports the destination value immediately after activation.   |

</FrameworkContent>

<FrameworkContent framework="vue3">

| Property                           | Type                      | Description                                                   |
| ---------------------------------- | ------------------------- | ------------------------------------------------------------- |
| `modelValue` / `update:modelValue` | `string`                  | The selected tab `value`.                                     |
| `tabs`                             | `GCurvedTabItems`         | Exactly two `{ value, label, disabled? }` items.              |
| `transitionDuration`               | `number`                  | Total transition duration in milliseconds. Defaults to `500`. |
| `ariaLabel`                        | `string`                  | Accessible name for the tab list.                             |
| `change`                           | `(value: string) => void` | Reports the destination value immediately after activation.   |

</FrameworkContent>

<FrameworkContent framework="react">

| Property             | Type                      | Description                                                   |
| -------------------- | ------------------------- | ------------------------------------------------------------- |
| `value`              | `string`                  | The selected tab `value`.                                     |
| `tabs`               | `GCurvedTabItems`         | Exactly two `{ value, label, disabled? }` items.              |
| `transitionDuration` | `number`                  | Total transition duration in milliseconds. Defaults to `500`. |
| `aria-label`         | `string`                  | Accessible name for the tab list.                             |
| `onChange`           | `(value: string) => void` | Reports the destination value immediately after activation.   |

</FrameworkContent>

`GCurvedTabs` is a fixed two-tab component with a curved junction. Activating another tab first collapses both sides into a same-colour rectangular bridge, then expands the destination curved state while the indicator moves immediately. Its container is transparent by default, and the selected tab draws its own outer curve independently of the parent background.

## Accessibility

The component uses native `button` elements with `tablist/tab` semantics. The selected tab is the roving tab stop; `Tab`, `Enter`, and left/right arrow keys are supported. Disabled tabs cannot be activated.

## Limitations

Its curved geometry deliberately supports two tabs only. Use a separate component for standard, multi-tab, pill, or segmented tab styles rather than extending this layout.
