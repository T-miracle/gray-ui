import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { startTabTransition, type GCurvedTabItems } from '@gray-ui/core';
import '@gray-ui/core/styles/g-curved-tabs.css';

export type GCurvedTabsProps = {
  value: string;
  tabs: GCurvedTabItems;
  onChange: (value: string) => void;
  transitionDuration?: number;
  'aria-label'?: string;
};

/** React adapter for the shared two-phase curved Tabs transition. */
export function GCurvedTabs({
  value,
  tabs,
  onChange,
  transitionDuration = 500,
  'aria-label': ariaLabel = 'Tabs',
}: GCurvedTabsProps) {
  const initialIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.value === value),
  );
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const [indicatorIndex, setIndicatorIndex] = useState(initialIndex);
  const [isNeutralizing, setIsNeutralizing] = useState(false);
  const cancelTransition = useRef<(() => void) | undefined>();
  const duration = Math.max(0, Number(transitionDuration) || 500);
  const style = useMemo(
    () =>
      ({
        '--g-curved-tabs-stage-one': `${Math.floor(duration / 2)}ms`,
        '--g-curved-tabs-stage-two': `${Math.ceil(duration / 2)}ms`,
        '--g-curved-tabs-indicator-duration': `${duration}ms`,
      }) as CSSProperties,
    [duration],
  );
  useEffect(() => {
    if (!cancelTransition.current) {
      const index = tabs.findIndex((tab) => tab.value === value);
      if (index >= 0) {
        setSelectedIndex(index);
        setIndicatorIndex(index);
      }
    }
  }, [tabs, value]);
  useEffect(() => () => cancelTransition.current?.(), []);
  /** Calls onChange before animation, then updates visual selection at the bridge boundary. */
  const select = (index: number) => {
    if (index === selectedIndex || cancelTransition.current || tabs[index]?.disabled) return;
    setIndicatorIndex(index);
    onChange(tabs[index].value);
    cancelTransition.current = startTabTransition(duration, {
      onNeutralize: () => setIsNeutralizing(true),
      onSelect: () => {
        setSelectedIndex(index);
        setIsNeutralizing(false);
      },
      onFinish: () => {
        cancelTransition.current = undefined;
      },
    });
  };
  return (
    <div
      className={`g-curved-tabs${isNeutralizing ? ' g-curved-tabs--neutralizing' : ''}`}
      style={style}
      data-selected-index={indicatorIndex}
      role="tablist"
      aria-label={ariaLabel}
    >
      {tabs.map((tab, index) => (
        <button
          key={tab.value}
          className="g-curved-tabs__tab"
          type="button"
          role="tab"
          data-selected={selectedIndex === index}
          aria-selected={selectedIndex === index}
          tabIndex={selectedIndex === index ? 0 : -1}
          disabled={tab.disabled}
          onClick={() => select(index)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') select((index + 1) % tabs.length);
            if (event.key === 'ArrowLeft') select((index - 1 + tabs.length) % tabs.length);
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
