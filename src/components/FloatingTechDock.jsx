import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';

function DesktopDockItem({ stack, mouseX, isActive, onSelect }) {
  const ref = useRef(null);
  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return 1000;

    return value - bounds.left - bounds.width / 2;
  });
  const scale = useSpring(
    useTransform(distance, [-150, 0, 150], [1, 1.28, 1]),
    { mass: 0.1, stiffness: 150, damping: 12 }
  );

  return (
    <div
      ref={ref}
      className="group relative flex h-14 w-14 shrink-0 items-center justify-center"
    >
      <motion.button
        type="button"
        aria-label={stack.name}
        aria-pressed={isActive}
        onMouseEnter={() => onSelect(stack.name)}
        onFocus={() => onSelect(stack.name)}
        onClick={() => onSelect(stack.name)}
        style={{ scale, transformOrigin: 'center bottom' }}
        className={`flex h-14 w-14 items-center justify-center rounded-2xl border backdrop-blur-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 ${
          isActive
            ? 'border-sky-400/70 bg-sky-400/15 shadow-[0_0_24px_rgba(56,189,248,0.25)]'
            : 'border-slate-700/70 bg-slate-950/75 hover:border-sky-400/50'
        }`}
      >
        <img
          src={stack.icon}
          alt=""
          loading="lazy"
          draggable="false"
          className={`h-7 w-7 object-contain ${stack.isMonochrome ? 'brightness-0 invert' : ''}`}
        />
      </motion.button>
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-950/95 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
        {stack.name}
      </span>
    </div>
  );
}

export function FloatingTechDock({
  stacks,
  activeStackName,
  openLabel,
  onSelect,
}) {
  const mouseX = useMotionValue(Number.POSITIVE_INFINITY);
  return (
    <div className="relative z-20 mx-auto flex w-full max-w-5xl justify-center">
      <motion.div
        onMouseMove={(event) => mouseX.set(event.clientX)}
        onMouseLeave={() => mouseX.set(Number.POSITIVE_INFINITY)}
        className="hidden h-24 items-end gap-3 overflow-visible rounded-[1.75rem] border border-slate-700/80 bg-slate-950/80 px-5 pb-3 pt-4 shadow-[0_15px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl md:flex"
      >
        {stacks.map((stack) => (
          <DesktopDockItem
            key={stack.name}
            stack={stack}
            mouseX={mouseX}
            isActive={stack.name === activeStackName}
            onSelect={onSelect}
          />
        ))}
      </motion.div>

      <div
        role="group"
        aria-label={openLabel}
        className="w-full overflow-hidden py-2 md:hidden"
      >
        <div
          className="flex h-28 snap-x snap-mandatory items-center overflow-x-auto overflow-y-hidden overscroll-x-contain px-[calc(50%-3rem)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onScroll={(event) => {
            const track = event.currentTarget;
            const center = track.getBoundingClientRect().left + track.clientWidth / 2;
            const buttons = [...track.querySelectorAll('[data-stack-button]')];
            const centered = buttons.reduce((closest, button) => {
              const buttonCenter = button.getBoundingClientRect().left + button.offsetWidth / 2;
              const closestCenter = closest.getBoundingClientRect().left + closest.offsetWidth / 2;
              return Math.abs(buttonCenter - center) < Math.abs(closestCenter - center)
                ? button
                : closest;
            }, buttons[0]);
            if (centered?.dataset.stackName !== activeStackName) {
              onSelect(centered?.dataset.stackName);
            }
          }}
        >
          {stacks.map((stack) => {
            const isActive = stack.name === activeStackName;

            return (
              <button
                key={stack.name}
                type="button"
                data-stack-button
                data-stack-name={stack.name}
                aria-label={stack.name}
                aria-pressed={isActive}
                onClick={(event) => {
                  onSelect(stack.name);
                  const track = event.currentTarget.parentElement;
                  const offset = event.currentTarget.getBoundingClientRect().left + event.currentTarget.offsetWidth / 2 - (track.getBoundingClientRect().left + track.clientWidth / 2);
                  track.scrollBy({ left: offset, behavior: 'smooth' });
                }}
                className={`mx-2 flex h-20 w-20 shrink-0 snap-center flex-col items-center justify-center gap-1.5 rounded-2xl border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  isActive
                    ? '-translate-y-2 scale-100 border-sky-400/70 bg-sky-400/15 text-white shadow-[0_0_24px_rgba(56,189,248,0.18)]'
                    : 'translate-y-3 scale-75 border-slate-700/60 bg-slate-950/70 text-slate-400 opacity-65'
                }`}
              >
                <img
                  src={stack.icon}
                  alt=""
                  loading="lazy"
                  draggable="false"
                  className={`shrink-0 object-contain transition-all ${isActive ? 'h-9 w-9' : 'h-7 w-7'} ${stack.isMonochrome ? 'brightness-0 invert' : ''}`}
                />
                <span className="max-w-full truncate px-1 text-center font-mono text-[9px] leading-tight">
                  {stack.name}
                </span>
              </button>
            );
          })}
        </div>
        <div aria-hidden="true" className="-mt-1 flex justify-center gap-1.5">
          {stacks.map((stack) => (
            <span
              key={stack.name}
              className={`h-1 rounded-full transition-all ${stack.name === activeStackName ? 'w-5 bg-sky-400' : 'w-1.5 bg-slate-600'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
