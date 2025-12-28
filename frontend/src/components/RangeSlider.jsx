function RangeSlider({
  min,
  max,
  step,
  minValue,
  maxValue,
  onMinChange,
  onMaxChange
}) {
  function handleMin(e) {
    const value = Math.min(+e.target.value, maxValue - step);
    onMinChange(value);
  }

  function handleMax(e) {
    const value = Math.max(+e.target.value, minValue + step);
    onMaxChange(value);
  }

  const left = ((minValue - min) / (max - min)) * 100;
  const right = ((maxValue - min) / (max - min)) * 100;

  return (
    <div className="space-y-3">

      {/* INPUTS */}
      <div className="flex gap-2">
        <input
          type="number"
          value={minValue}
          onChange={e => onMinChange(+e.target.value)}
          className="w-1/2 px-3 py-2 rounded-xl bg-[#eef2df] border border-[#d7decf]"
        />
        <input
          type="number"
          value={maxValue}
          onChange={e => onMaxChange(+e.target.value)}
          className="w-1/2 px-3 py-2 rounded-xl bg-[#eef2df] border border-[#d7decf]"
        />
      </div>

      {/* SLIDER */}
      <div className="relative h-2">
        {/* Track */}
        <div className="absolute inset-0 rounded-full bg-[#d7decf]" />

        {/* Active range */}
        <div
          className="absolute h-2 rounded-full bg-[#5a6f4d]"
          style={{
            left: `${left}%`,
            width: `${right - left}%`
          }}
        />

        {/* MIN THUMB */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minValue}
          onChange={handleMin}
          className="
            absolute w-full h-2 appearance-none bg-transparent
            pointer-events-auto
          "
        />

        {/* MAX THUMB */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxValue}
          onChange={handleMax}
          className="
            absolute w-full h-2 appearance-none bg-transparent
            pointer-events-auto
          "
        />
      </div>
    </div>
  );
}
