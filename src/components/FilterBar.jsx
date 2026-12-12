// Кнопки фильтра по категориям. Используется на нескольких страницах.
// options — список категорий, active — выбранная, onChange — что делать при клике.
function FilterBar({ options, active, onChange }) {
  return (
    <div className="filter-bar" role="group" aria-label="Фильтр">
      {options.map((option) => (
        <button
          key={option}
          className={option === active ? 'chip chip--active' : 'chip'}
          aria-pressed={option === active}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export default FilterBar
