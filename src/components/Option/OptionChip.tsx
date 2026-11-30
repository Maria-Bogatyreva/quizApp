import './option.scss'

interface OptionChipProps {
  title: string;
  onChange: ()=>void;
  value: string;
  name: string;
  checked: boolean
}

const OptionChip = ({title, name, value, checked, onChange}: OptionChipProps)  => {
  return (
    <label className="option">
      {title}
      <input type="radio"
             name={name}
             className="option__input"
             value={value}
             checked={checked}
             onChange={onChange}
      />
    </label>
  )
}
export default OptionChip
